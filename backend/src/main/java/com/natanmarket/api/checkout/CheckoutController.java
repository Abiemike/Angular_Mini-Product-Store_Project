package com.natanmarket.api.checkout;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/checkout/sessions")
@CrossOrigin(origins = "${storefront.cors-origin:http://localhost:4200}")
public class CheckoutController {

    private final CheckoutService checkoutService;

    public CheckoutController(CheckoutService checkoutService) {
        this.checkoutService = checkoutService;
    }

    @PostMapping
    public CheckoutSessionResponse createSession(@RequestBody CreateCheckoutSessionRequest request) {
        return checkoutService.createSession(request);
    }

    @GetMapping("/{sessionId}")
    public CheckoutPaymentStatus getPaymentStatus(@PathVariable String sessionId) {
        return checkoutService.getPaymentStatus(sessionId);
    }
}
