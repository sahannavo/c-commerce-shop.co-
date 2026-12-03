package com.shopco.order;

import com.shopco.auth.Role;
import com.shopco.auth.User;
import com.shopco.auth.UserRepository;
import com.shopco.product.Product;
import com.shopco.product.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.UUID;

import static com.shopco.order.OrderDtos.*;

@Service
@RequiredArgsConstructor
@SuppressWarnings("null")
public class OrderService {

    private static final BigDecimal DELIVERY_FEE = new BigDecimal("15.00");

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional
    public OrderResponse createOrder(CreateOrderRequest req, UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = Order.builder()
                .userId(userId)
                .customerName(user.getName())
                .shippingAddress(req.shippingAddress().trim())
                .status(OrderStatus.PENDING)
                .build();

        BigDecimal subtotal = BigDecimal.ZERO;
        for (OrderItemRequest itemReq : req.items()) {
            Product product = productRepository.findById(itemReq.productId())
                    .orElseThrow(() -> new RuntimeException("Product not found: " + itemReq.productId()));

            BigDecimal lineTotal = product.getPrice().multiply(BigDecimal.valueOf(itemReq.quantity()));
            subtotal = subtotal.add(lineTotal);

            order.getItems().add(OrderItem.builder()
                    .order(order)
                    .productId(product.getId())
                    .productTitle(product.getTitle())
                    .size(itemReq.size())
                    .color(itemReq.color())
                    .quantity(itemReq.quantity())
                    .unitPrice(product.getPrice())
                    .build());
        }

        BigDecimal discount = BigDecimal.ZERO;
        if (req.promoCode() != null &&
                (req.promoCode().equalsIgnoreCase("SHOP20") || req.promoCode().equalsIgnoreCase("SAVE20"))) {
            discount = subtotal.multiply(new BigDecimal("0.20")).setScale(2, RoundingMode.HALF_UP);
        }

        BigDecimal total = subtotal.subtract(discount).add(DELIVERY_FEE);
        order.setSubtotal(subtotal);
        order.setDiscount(discount);
        order.setDeliveryFee(DELIVERY_FEE);
        order.setTotal(total);

        return OrderResponse.from(orderRepository.save(order));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> listOrders(UUID userId, boolean isSeller) {
        List<Order> orders = isSeller
                ? orderRepository.findAllByOrderByCreatedAtDesc()
                : orderRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return orders.stream().map(OrderResponse::from).toList();
    }

    @Transactional
    public OrderResponse updateStatus(UUID orderId, OrderStatus status) {
        Order order = orderRepository.findWithDetailsById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(status);
        return OrderResponse.from(orderRepository.save(order));
    }

    @Transactional
    public OrderResponse sendMessage(UUID orderId, UUID userId, Role role, String text) {
        Order order = orderRepository.findWithDetailsById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (role == Role.CUSTOMER && !order.getUserId().equals(userId)) {
            throw new AccessDeniedException("Cannot message on another customer's order");
        }

        order.getMessages().add(OrderMessage.builder()
                .order(order)
                .senderRole(role)
                .text(text.trim())
                .build());

        return OrderResponse.from(orderRepository.save(order));
    }
}
