package com.shopco.config;

import com.shopco.auth.Role;
import com.shopco.auth.User;
import com.shopco.auth.UserRepository;
import com.shopco.product.Product;
import com.shopco.product.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        User seller = userRepository.findByEmail("seller@shop.co").orElseGet(() ->
                userRepository.save(User.builder()
                        .name("SHOP.CO Store")
                        .email("seller@shop.co")
                        .passwordHash(passwordEncoder.encode("password123"))
                        .role(Role.SELLER)
                        .build())
        );

        List<Product> seedProducts = List.of(
                Product.builder()
                        .slug("gradient-graphic-t-shirt")
                        .title("Gradient Graphic T-shirt")
                        .description("Vibrant gradient graphic tee crafted from soft combed cotton.")
                        .price(new BigDecimal("145"))
                        .rating(3.5)
                        .category("t-shirts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/gradient-graphic-t-shirt.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("polo-with-tipping-details")
                        .title("Polo with Tipping Details")
                        .description("Classic knit polo featuring contrast collar and cuff tipping.")
                        .price(new BigDecimal("180"))
                        .rating(4.5)
                        .category("shirts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/polo-tipping-details.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("black-striped-t-shirt")
                        .title("Black Striped T-shirt")
                        .description("Raglan sleeve striped tee with a relaxed streetwear fit.")
                        .price(new BigDecimal("120"))
                        .originalPrice(new BigDecimal("150"))
                        .discountPercent(30)
                        .rating(5.0)
                        .category("t-shirts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/black-striped-t-shirt.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("skinny-fit-jeans")
                        .title("Skinny Fit Jeans")
                        .description("Stretch-denim skinny jeans with subtle distressed detailing.")
                        .price(new BigDecimal("240"))
                        .originalPrice(new BigDecimal("260"))
                        .discountPercent(20)
                        .rating(3.5)
                        .category("jeans")
                        .dressStyle("casual")
                        .imageUrl("/images/products/skinny-fit-jeans.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("checkered-shirt")
                        .title("Checkered Shirt")
                        .description("Soft brushed flannel checkered button-down shirt.")
                        .price(new BigDecimal("180"))
                        .rating(4.5)
                        .category("shirts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/checkered-shirt.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("sleeve-striped-t-shirt")
                        .title("Sleeve Striped T-shirt")
                        .description("Two-tone raglan tee with vertical contrast stripes.")
                        .price(new BigDecimal("130"))
                        .originalPrice(new BigDecimal("160"))
                        .discountPercent(30)
                        .rating(4.5)
                        .category("t-shirts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/sleeve-striped-t-shirt.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("vertical-striped-shirt")
                        .title("Vertical Striped Shirt")
                        .description("Tailored mandarin-collar shirt with crisp vertical stripes.")
                        .price(new BigDecimal("212"))
                        .originalPrice(new BigDecimal("232"))
                        .discountPercent(20)
                        .rating(5.0)
                        .category("shirts")
                        .dressStyle("formal")
                        .imageUrl("/images/products/vertical-striped-shirt.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("courage-graphic-t-shirt")
                        .title("Courage Graphic T-shirt")
                        .description("Bold statement graphic tee in heavyweight cotton.")
                        .price(new BigDecimal("145"))
                        .rating(4.0)
                        .category("t-shirts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/courage-graphic-t-shirt.png")
                        .sellerId(seller.getId())
                        .build(),
                Product.builder()
                        .slug("loose-fit-bermuda-shorts")
                        .title("Loose Fit Bermuda Shorts")
                        .description("Relaxed denim bermuda shorts built for everyday comfort.")
                        .price(new BigDecimal("80"))
                        .rating(3.0)
                        .category("shorts")
                        .dressStyle("casual")
                        .imageUrl("/images/products/loose-fit-bermuda-shorts.png")
                        .sellerId(seller.getId())
                        .build()
        );

        for (Product product : seedProducts) {
            if (!productRepository.existsBySlug(product.getSlug())) {
                productRepository.save(product);
            }
        }
    }
}
