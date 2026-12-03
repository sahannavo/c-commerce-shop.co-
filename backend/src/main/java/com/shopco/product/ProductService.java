package com.shopco.product;

import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

import static com.shopco.product.ProductDtos.*;

@Service
@RequiredArgsConstructor
@SuppressWarnings("null")
public class ProductService {

    private final ProductRepository productRepository;

    @Transactional(readOnly = true)
    public Page<ProductResponse> listProducts(
            String category,
            String dressStyle,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            String q,
            Pageable pageable
    ) {
        var spec = ProductSpecification.withFilters(category, dressStyle, minPrice, maxPrice, q);
        return productRepository.findAll(spec, pageable).map(ProductResponse::from);
    }

    @Transactional(readOnly = true)
    public ProductResponse getBySlug(String slug) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Product not found: " + slug));
        return ProductResponse.from(product);
    }

    @Transactional
    public ProductResponse createProduct(CreateProductRequest req, UUID sellerId) {
        String baseSlug = req.title().toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
        String slug = productRepository.existsBySlug(baseSlug)
                ? baseSlug + "-" + System.currentTimeMillis()
                : baseSlug;

        Product product = Product.builder()
                .slug(slug)
                .title(req.title().trim())
                .description(req.description())
                .price(req.price())
                .originalPrice(req.originalPrice())
                .discountPercent(req.discountPercent())
                .category(req.category().toLowerCase())
                .dressStyle(req.dressStyle().toLowerCase())
                .imageUrl(req.imageUrl().trim())
                .sellerId(sellerId)
                .build();

        return ProductResponse.from(productRepository.save(product));
    }

    @Transactional
    public void deleteProduct(UUID id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Product not found");
        }
        productRepository.deleteById(id);
    }
}
