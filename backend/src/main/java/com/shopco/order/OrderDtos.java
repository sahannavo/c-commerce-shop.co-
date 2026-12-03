package com.shopco.order;

import com.shopco.auth.Role;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class OrderDtos {

    public record OrderItemRequest(
            @NotNull(message = "Product ID is required")
            UUID productId,
            String size,
            String color,
            @NotNull(message = "Quantity is required")
            @Positive(message = "Quantity must be at least 1")
            Integer quantity
    ) {}

    public record CreateOrderRequest(
            @NotBlank(message = "Shipping address is required")
            String shippingAddress,

            String promoCode,

            @NotEmpty(message = "Order must contain at least one item")
            @Valid
            List<OrderItemRequest> items
    ) {}

    public record UpdateOrderStatusRequest(
            @NotNull(message = "Status is required")
            OrderStatus status
    ) {}

    public record SendOrderMessageRequest(
            @NotBlank(message = "Message text is required")
            String text
    ) {}

    public record OrderItemResponse(
            UUID id,
            UUID productId,
            String productTitle,
            String size,
            String color,
            Integer quantity,
            BigDecimal unitPrice
    ) {
        public static OrderItemResponse from(OrderItem item) {
            return new OrderItemResponse(
                    item.getId(),
                    item.getProductId(),
                    item.getProductTitle(),
                    item.getSize(),
                    item.getColor(),
                    item.getQuantity(),
                    item.getUnitPrice()
            );
        }
    }

    public record OrderMessageResponse(
            UUID id,
            Role senderRole,
            String text,
            Instant createdAt
    ) {
        public static OrderMessageResponse from(OrderMessage msg) {
            return new OrderMessageResponse(
                    msg.getId(),
                    msg.getSenderRole(),
                    msg.getText(),
                    msg.getCreatedAt()
            );
        }
    }

    public record OrderResponse(
            UUID id,
            String customerName,
            OrderStatus status,
            BigDecimal subtotal,
            BigDecimal discount,
            BigDecimal deliveryFee,
            BigDecimal total,
            String shippingAddress,
            Instant createdAt,
            List<OrderItemResponse> items,
            List<OrderMessageResponse> messages
    ) {
        public static OrderResponse from(Order o) {
            return new OrderResponse(
                    o.getId(),
                    o.getCustomerName(),
                    o.getStatus(),
                    o.getSubtotal(),
                    o.getDiscount(),
                    o.getDeliveryFee(),
                    o.getTotal(),
                    o.getShippingAddress(),
                    o.getCreatedAt(),
                    o.getItems().stream().map(OrderItemResponse::from).toList(),
                    o.getMessages().stream().map(OrderMessageResponse::from).toList()
            );
        }
    }
}
