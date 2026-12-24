# Natan Mini Market API

A Spring Boot REST API for the Natan Mini Market product catalog and Stripe-hosted checkout. The initial catalog is held in memory; changes are reset when the application restarts.

## Requirements

- Java 17 or newer
- Maven 3.6.3 or newer

## Run

From this directory:

```shell
mvn spring-boot:run
```

The API listens on `http://localhost:8080`. To allow a different storefront origin, set `STOREFRONT_CORS_ORIGIN` to that origin before starting the application.

For local Stripe test-mode checkout, set a Stripe **test** secret key in the environment. Never commit or share the key:

```powershell
$env:STRIPE_SECRET_KEY = "sk_test_your_key_here"
$env:STOREFRONT_BASE_URL = "http://localhost:4200"
$env:STOREFRONT_CORS_ORIGIN = "http://localhost:4200"
mvn spring-boot:run
```

The checkout session is created using product IDs and quantities; the server looks up prices and shipping. Stripe Checkout collects billing and payment details. Payment methods shown are controlled by Stripe Dashboard settings and the customer's eligibility. The application does not receive card numbers or CVV.

## Endpoints

- `GET /api/products` — list featured products
- `GET /api/products?category=Apparel` — filter by category
- `GET /api/products?q=tee` — search product names, categories, and descriptions
- `GET /api/products?sort=price-asc` — sort by `price-asc`, `price-desc`, or `rating-desc`; `featured` preserves catalog order
- `GET /api/products/{id}` — retrieve one product (returns 404 if it does not exist)
- `POST /api/checkout/sessions` — create a Stripe-hosted Checkout session from `{ "items": [{ "productId": 1, "quantity": 2 }] }`; returns the Stripe checkout URL
- `GET /api/checkout/sessions/{sessionId}` — verify whether a Stripe Checkout session is paid

For production, deploy the API over HTTPS, set `STRIPE_SECRET_KEY` and the storefront origin/base URL in the hosting environment, and configure the storefront's production `apiBaseUrl` to the deployed API. Use a Stripe webhook before adding automatic order fulfillment.
