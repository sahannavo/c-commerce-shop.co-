package com.shopco.product;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Entity
@Table(name = "product_variants")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductVariant {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;

    @Column(nullable = false, length = 40)
    private String colorName;

    @Column(nullable = false, length = 20)
    private String colorHex;

    @Column(nullable = false, length = 20)
    private String size;

    @Column(nullable = false)
    @Builder.Default
    private Integer stock = 10;
}
