package com.natanmarket.api.product;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(ProductController.class)
@Import(ProductService.class)
class ProductControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void listsFilteredProductsAsJson() throws Exception {
        mockMvc.perform(get("/api/products")
                        .param("category", "apparel")
                        .param("q", "tee")
                        .param("sort", "price-asc"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1))
                .andExpect(jsonPath("$[0].name").value("Everyday Essential Tee"))
                .andExpect(jsonPath("$[0].price").value(32.0));
    }

    @Test
    void returnsNotFoundForAnUnknownProduct() throws Exception {
        mockMvc.perform(get("/api/products/99"))
                .andExpect(status().isNotFound());
    }
}
