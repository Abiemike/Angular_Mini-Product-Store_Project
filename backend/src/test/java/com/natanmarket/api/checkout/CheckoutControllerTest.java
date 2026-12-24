package com.natanmarket.api.checkout;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.natanmarket.api.product.ProductService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(CheckoutController.class)
@Import({CheckoutService.class, ProductService.class})
class CheckoutControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void rejectsEmptyCart() throws Exception {
        mockMvc.perform(post("/api/checkout/sessions")
                        .contentType("application/json")
                        .content("{\"items\":[]}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsUnsupportedQuantities() throws Exception {
        mockMvc.perform(post("/api/checkout/sessions")
                        .contentType("application/json")
                        .content("{\"items\":[{\"productId\":1,\"quantity\":100}]}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void rejectsProductsNotInTheServerCatalog() throws Exception {
        mockMvc.perform(post("/api/checkout/sessions")
                        .contentType("application/json")
                        .content("{\"items\":[{\"productId\":99,\"quantity\":1}]}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void reportsMissingStripeConfigurationInsteadOfFakingCheckout() throws Exception {
        mockMvc.perform(post("/api/checkout/sessions")
                        .contentType("application/json")
                        .content("{\"items\":[{\"productId\":1,\"quantity\":1}]}"))
                .andExpect(status().isServiceUnavailable());
    }
}
