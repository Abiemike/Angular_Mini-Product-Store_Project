# Natan Mini Market

A responsive Angular storefront for thoughtfully curated everyday products. It includes a searchable catalog, product pages, a persistent demo cart, local demo accounts, and a role-gated product dashboard.

> **Demo only:** products, accounts, sessions, and cart contents are stored in the browser. Passwords are not securely stored, and the admin route is not protected against client-side tampering. Do not use this implementation for real users, payments, or production inventory. Replace the local services with a trusted API and server-side authorization before launch.

## Requirements

- Node.js 20.19 or newer
- npm

## Run locally

```bash
npm ci
npm start
```

Open [http://localhost:4200](http://localhost:4200). The starter catalog is available without an API key or backend.

### Admin demo

- Email: `admin@store.demo`
- Password: `admin123`

Sign in and choose **Manage** in the navigation to add, edit, or remove products. The demo account is initialized in browser storage when first used. Use **Sign out** to end the local session.

## Storefront features

- Responsive navigation and product cards
- Product images with a local fallback when an image URL fails
- Search, category filters, and price/rating sorting
- Individual product detail pages
- Shopping bag with quantity controls, removal, shipping estimate, and demo checkout
- Local customer registration and demo admin sign-in
- Admin product dashboard with browser-persisted catalog changes

## Build and tests

```bash
npm run build
npm test -- --watch=false
```

The Angular production build is written to `dist/assignment-two`.

## Deployment

This project is configured for Angular SSR and needs a Node.js host. A Render Blueprint is included in [`render.yaml`](./render.yaml):

1. Connect the repository to Render and create a Blueprint from the repository.
2. Review the `mini-market` web service and deploy it.
3. The blueprint builds with `npm ci && npm run build` and starts with `npm run serve:ssr:AssignmentTwo`.

The Node server listens on the host-provided `PORT` environment variable. Use Node.js 20.19 or newer.

The included [GitHub Actions workflow](./.github/workflows/ci.yml) runs the production build and unit tests on pushes and pull requests. Add hosting-specific secrets and a deployment workflow only after selecting a production backend and deployment target. The current local demo data is browser-specific and is not shared across visitors.

## Technology

- Angular 21 with standalone components and SSR
- TypeScript and Angular signals
- Browser local storage for demo persistence
- Vitest for unit tests

## Contributing

1. Create a branch for your change.
2. Run `npm ci`, `npm run build`, and the focused tests.
3. Open a pull request describing the user-facing change and validation performed.

For production work, use server-side authentication and role checks, validate all product data on the server, and integrate a payment provider without storing payment credentials in this application.
