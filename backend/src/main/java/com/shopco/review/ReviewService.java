package com.shopco.review;

import com.shopco.auth.User;
import com.shopco.auth.UserRepository;
import com.shopco.product.Product;
import com.shopco.product.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

import static com.shopco.review.ReviewDtos.*;

@Service
@RequiredArgsConstructor
@SuppressWarnings("null")
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public Page<ReviewResponse> listByProductSlug(String slug, Pageable pageable) {
        return reviewRepository.findByProductSlug(slug, pageable).map(ReviewResponse::from);
    }

    @Transactional
    public ReviewResponse createReview(String slug, CreateReviewRequest req, UUID userId) {
        Product product = productRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Product not found: " + slug));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Review review = Review.builder()
                .product(product)
                .userId(userId)
                .authorName(user.getName())
                .rating(req.rating())
                .comment(req.comment().trim())
                .verified(true)
                .build();

        return ReviewResponse.from(reviewRepository.save(review));
    }
}
