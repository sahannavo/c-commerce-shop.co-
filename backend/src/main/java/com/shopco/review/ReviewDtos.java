package com.shopco.review;

import jakarta.validation.constraints.*;

import java.time.Instant;
import java.util.UUID;

public class ReviewDtos {

    public record CreateReviewRequest(
            @NotNull(message = "Rating is required")
            @DecimalMin(value = "1.0", message = "Rating must be at least 1")
            @DecimalMax(value = "5.0", message = "Rating must be at most 5")
            Double rating,

            @NotBlank(message = "Comment is required")
            String comment
    ) {}

    public record ReviewResponse(
            UUID id,
            String author,
            Double rating,
            String comment,
            Boolean verified,
            Instant createdAt
    ) {
        public static ReviewResponse from(Review r) {
            return new ReviewResponse(
                    r.getId(),
                    r.getAuthorName(),
                    r.getRating(),
                    r.getComment(),
                    r.getVerified(),
                    r.getCreatedAt()
            );
        }
    }
}
