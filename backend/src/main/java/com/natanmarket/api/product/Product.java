package com.natanmarket.api.product;

import java.math.BigDecimal;

public record Product(
        long id,
        String name,
        String category,
        BigDecimal price,
        BigDecimal rating,
        String tag,
        String description,
        String imageUrl
) {
}
