package com.natanmarket.api.checkout;

import java.util.List;

public record CreateCheckoutSessionRequest(List<Item> items) {

    public record Item(long productId, int quantity) {
    }
}
