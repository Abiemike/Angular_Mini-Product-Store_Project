package com.natanmarket.api.product;

import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.stream.Stream;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class ProductService {

    private static final List<Product> PRODUCTS = List.of(
            new Product(1, "Everyday Essential Tee", "Apparel", new BigDecimal("32.00"), new BigDecimal("4.8"),
                    "Bestseller", "A soft, heavyweight cotton tee with a relaxed fit and thoughtful details. Made to be worn on repeat.",
                    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"),
            new Product(2, "Studio Wireless Headphones", "Tech", new BigDecimal("129.00"), new BigDecimal("4.9"),
                    "Popular", "Immersive sound, a comfortable fit, and all-day battery life for your favorite playlists and podcasts.",
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85"),
            new Product(3, "Minimal Ceramic Vessels", "Home", new BigDecimal("48.00"), new BigDecimal("4.7"),
                    null, "A collection of hand-finished stoneware pieces with a calm, sculptural silhouette for your home.",
                    "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85"),
            new Product(4, "Daily Carry Backpack", "Accessories", new BigDecimal("86.00"), new BigDecimal("4.6"),
                    "New", "A versatile, water-resistant daypack with a padded laptop sleeve and room for everything in between.",
                    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85"),
            new Product(5, "Classic Analog Watch", "Accessories", new BigDecimal("155.00"), new BigDecimal("4.8"),
                    null, "A timeless stainless steel watch with a clean dial, reliable movement, and an easy-to-wear profile.",
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"),
            new Product(6, "Everyday Running Shoe", "Apparel", new BigDecimal("94.00"), new BigDecimal("4.7"),
                    null, "Lightweight cushioning and a breathable knit upper make this an easy choice for miles or errands.",
                    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85"),
            new Product(7, "Instant Film Camera", "Tech", new BigDecimal("112.00"), new BigDecimal("4.5"),
                    "Staff pick", "Capture the little moments with a pocket-sized instant camera that turns memories into keepsakes.",
                    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85"),
            new Product(8, "Soft Knit Throw", "Home", new BigDecimal("68.00"), new BigDecimal("4.9"),
                    null, "An inviting, textured throw blanket that brings a little extra warmth and comfort to your space.",
                    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85")
    );

    public List<Product> findProducts(String category, String query, String sort) {
        Stream<Product> products = PRODUCTS.stream();

        if (category != null && !category.isBlank()) {
            products = products.filter(product -> product.category().equalsIgnoreCase(category.trim()));
        }

        if (query != null && !query.isBlank()) {
            String normalizedQuery = query.trim().toLowerCase(Locale.ROOT);
            products = products.filter(product ->
                    product.name().toLowerCase(Locale.ROOT).contains(normalizedQuery)
                            || product.category().toLowerCase(Locale.ROOT).contains(normalizedQuery)
                            || product.description().toLowerCase(Locale.ROOT).contains(normalizedQuery));
        }

        Comparator<Product> comparator = comparatorFor(sort);
        if (comparator != null) {
            products = products.sorted(comparator);
        }
        return products.toList();
    }

    public Optional<Product> findProduct(long id) {
        return PRODUCTS.stream().filter(product -> product.id() == id).findFirst();
    }

    private Comparator<Product> comparatorFor(String sort) {
        if (sort == null || sort.isBlank() || sort.equalsIgnoreCase("featured")) {
            return null;
        }
        return switch (sort.toLowerCase(Locale.ROOT)) {
            case "price-asc" -> Comparator.comparing(Product::price);
            case "price-desc" -> Comparator.comparing(Product::price).reversed();
            case "rating-desc" -> Comparator.comparing(Product::rating).reversed();
            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unsupported sort value: " + sort);
        };
    }
}
