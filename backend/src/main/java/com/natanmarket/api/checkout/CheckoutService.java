package com.natanmarket.api.checkout;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

import com.natanmarket.api.product.Product;
import com.natanmarket.api.product.ProductService;
import com.stripe.StripeClient;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CheckoutService {

    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("75.00");
    private static final BigDecimal SHIPPING_PRICE = new BigDecimal("6.00");
    private static final int MAX_LINE_ITEMS = 50;
    private static final int MAX_QUANTITY_PER_ITEM = 99;

    private final ProductService productService;
    private final String stripeSecretKey;
    private final String storefrontBaseUrl;

    public CheckoutService(
            ProductService productService,
            @Value("${stripe.secret-key:}") String stripeSecretKey,
            @Value("${storefront.base-url:http://localhost:4200}") String storefrontBaseUrl
    ) {
        this.productService = productService;
        this.stripeSecretKey = stripeSecretKey;
        this.storefrontBaseUrl = storefrontBaseUrl.replaceAll("/+$", "");
    }

    public CheckoutSessionResponse createSession(CreateCheckoutSessionRequest request) {
        List<SessionCreateParams.LineItem> lineItems = buildLineItems(request);
        StripeClient stripeClient = stripeClient();

        SessionCreateParams.Builder params = SessionCreateParams.builder()
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl(storefrontBaseUrl + "/cart?checkout=success&session_id={CHECKOUT_SESSION_ID}")
                .setCancelUrl(storefrontBaseUrl + "/cart?checkout=cancelled");
        lineItems.forEach(params::addLineItem);

        try {
            Session session = stripeClient.checkout().sessions().create(params.build());
            if (session.getUrl() == null || session.getUrl().isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Stripe did not return a checkout URL.");
            }
            return new CheckoutSessionResponse(session.getUrl());
        } catch (StripeException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Unable to start secure checkout with Stripe.", exception);
        }
    }

    public CheckoutPaymentStatus getPaymentStatus(String sessionId) {
        if (sessionId == null || sessionId.isBlank() || sessionId.length() > 255) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A valid checkout session ID is required.");
        }

        try {
            Session session = stripeClient().checkout().sessions().retrieve(sessionId);
            String paymentStatus = session.getPaymentStatus();
            return new CheckoutPaymentStatus(paymentStatus, "paid".equals(paymentStatus));
        } catch (StripeException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Unable to verify the Stripe checkout session.", exception);
        }
    }

    private List<SessionCreateParams.LineItem> buildLineItems(CreateCheckoutSessionRequest request) {
        if (request == null || request.items() == null || request.items().isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Add at least one product before checkout.");
        }
        if (request.items().size() > MAX_LINE_ITEMS) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Too many different products in one checkout.");
        }

        List<SessionCreateParams.LineItem> lineItems = new ArrayList<>();
        BigDecimal subtotal = BigDecimal.ZERO;
        for (CreateCheckoutSessionRequest.Item item : request.items()) {
            if (item == null || item.productId() < 1 || item.quantity() < 1 || item.quantity() > MAX_QUANTITY_PER_ITEM) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Each checkout item needs a valid product ID and quantity from 1 to 99.");
            }

            Product product = productService.findProduct(item.productId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown product ID: " + item.productId()));
            subtotal = subtotal.add(product.price().multiply(BigDecimal.valueOf(item.quantity())));
            lineItems.add(lineItem(product.name(), product.price(), item.quantity()));
        }

        if (subtotal.compareTo(FREE_SHIPPING_THRESHOLD) < 0) {
            lineItems.add(lineItem("Shipping", SHIPPING_PRICE, 1));
        }
        return lineItems;
    }

    private SessionCreateParams.LineItem lineItem(String name, BigDecimal price, int quantity) {
        SessionCreateParams.LineItem.PriceData.ProductData productData =
                SessionCreateParams.LineItem.PriceData.ProductData.builder()
                        .setName(name)
                        .build();
        SessionCreateParams.LineItem.PriceData priceData =
                SessionCreateParams.LineItem.PriceData.builder()
                        .setCurrency("usd")
                        .setUnitAmount(price.movePointRight(2).longValueExact())
                        .setProductData(productData)
                        .build();
        return SessionCreateParams.LineItem.builder()
                .setQuantity((long) quantity)
                .setPriceData(priceData)
                .build();
    }

    private StripeClient stripeClient() {
        if (stripeSecretKey == null || stripeSecretKey.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Stripe checkout is not configured. Set the STRIPE_SECRET_KEY environment variable."
            );
        }
        return new StripeClient(stripeSecretKey);
    }
}
