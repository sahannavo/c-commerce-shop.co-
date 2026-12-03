package com.shopco.product;

import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public class ProductSpecification {

    public static Specification<Product> withFilters(
            String category,
            String dressStyle,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            String q
    ) {
        return Specification
                .where(hasCategory(category))
                .and(hasDressStyle(dressStyle))
                .and(minPrice(minPrice))
                .and(maxPrice(maxPrice))
                .and(searchQuery(q));
    }

    private static Specification<Product> hasCategory(String category) {
        return (root, query, cb) ->
                (category == null || category.isBlank())
                        ? null
                        : cb.equal(cb.lower(root.get("category")), category.toLowerCase());
    }

    private static Specification<Product> hasDressStyle(String dressStyle) {
        return (root, query, cb) ->
                (dressStyle == null || dressStyle.isBlank())
                        ? null
                        : cb.equal(cb.lower(root.get("dressStyle")), dressStyle.toLowerCase());
    }

    private static Specification<Product> minPrice(BigDecimal minPrice) {
        return (root, query, cb) ->
                minPrice == null ? null : cb.greaterThanOrEqualTo(root.get("price"), minPrice);
    }

    private static Specification<Product> maxPrice(BigDecimal maxPrice) {
        return (root, query, cb) ->
                maxPrice == null ? null : cb.lessThanOrEqualTo(root.get("price"), maxPrice);
    }

    private static Specification<Product> searchQuery(String q) {
        return (root, query, cb) -> {
            if (q == null || q.isBlank()) return null;
            String pattern = "%" + q.toLowerCase().trim() + "%";
            return cb.or(
                    cb.like(cb.lower(root.get("title")), pattern),
                    cb.like(cb.lower(root.get("category")), pattern)
            );
        };
    }
}
