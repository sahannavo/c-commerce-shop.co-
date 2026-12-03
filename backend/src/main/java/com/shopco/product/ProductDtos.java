package com.shopco.product;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public class ProductDtos {

    public record CreateProductRequest(
            @NotBlank(message = "Title is required")
            String title,

            String description,

            @NotNull(message = "Price is required")
            @Positive(message = "Price must be positive")
            BigDecimal price,

            BigDecimal originalPrice,
            Integer discountPercent,

            @NotBlank(message = "Category is required")
            String category,

            @NotBlank(message = "Dress style is required")
            String dressStyle,

            @NotBlank(message = "Image URL is required")
            String imageUrl
    ) {}

    public record VariantResponse(
            UUID id,
            String colorName,
            String colorHex,
            String size,
            Integer stock
    ) {
        public static VariantResponse from(ProductVariant v) {
            return new VariantResponse(v.getId(), v.getColorName(), v.getColorHex(), v.getSize(), v.getStock());
        }
    }

    public record ProductResponse(
            UUID id,
            String slug,
            String title,
            String description,
            BigDecimal price,
            BigDecimal originalPrice,
            Integer discountPercent,
            Double rating,
            String category,
            String dressStyle,
            String imageUrl,
            List<VariantResponse> variants
    ) {
        public static ProductResponse from(Product p) {
            return new ProductResponse(
                    p.getId(),
                    p.getSlug(),
                    p.getTitle(),
                    p.getDescription(),
                    p.getPrice(),
                    p.getOriginalPrice(),
                    p.getDiscountPercent(),
                    p.getRating(),
                    p.getCategory(),
                    p.getDressStyle(),
                    p.getImageUrl(),
                    p.getVariants().stream().map(VariantResponse::from).toList()
            );
        }
    }
}
