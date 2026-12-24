package com.natanmarket.api.product;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;

class ProductServiceTest {

    private final ProductService productService = new ProductService();

    @Test
    void filtersByCategoryAndSearchWithoutCaseSensitivity() {
        List<Product> products = productService.findProducts("apparel", "TEE", "featured");

        assertEquals(1, products.size());
        assertEquals(1, products.get(0).id());
    }

    @Test
    void sortsByPriceFromLowToHigh() {
        List<Product> products = productService.findProducts(null, null, "price-asc");

        assertEquals(1, products.get(0).id());
        assertEquals(5, products.get(products.size() - 1).id());
    }

    @Test
    void findsProductById() {
        assertEquals("Soft Knit Throw", productService.findProduct(8).orElseThrow().name());
        assertTrue(productService.findProduct(99).isEmpty());
    }
}
