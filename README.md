# QA Automation Challenge – NaNLABS

End-to-end automated test suite built with **Cypress** against [automationexercise.com](https://automationexercise.com).

---

## Why automationexercise.com?

It offers a realistic e-commerce flow (registration, login, product catalog, cart, checkout) backed by a public REST API — perfect for combining UI and API test strategies in a single suite.

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **Cypress 15** | E2E + API testing framework |
| **JavaScript (CommonJS)** | Test implementation |
| **Page Object Model** | Test maintainability |
| **GitHub Actions** | CI/CD pipeline |

---

## Project Structure

```
├── .github/
│   └── workflows/
│       └── cypress.yml          # CI pipeline (matrix per suite)
├── cypress/
│   ├── e2e/
│   │   ├── auth.cy.js           # Registration, login, logout
│   │   ├── products.cy.js       # Listing, search, filters, detail
│   │   ├── cart.cy.js           # Add, remove, cart state
│   │   ├── checkout.cy.js       # Guest redirect, full checkout
│   │   └── api/
│   │       └── api.cy.js           # Products, Brands & Login API
│   ├── fixtures/
│   │   ├── users.json           # User templates & payment data
│   │   └── products.json        # Search terms & filter values
│   └── support/
│       ├── commands.js          # Custom Cypress commands
│       ├── e2e.js               # Global setup
│       └── pages/               # Page Object Model
│           ├── HomePage.js
│           ├── LoginPage.js
│           ├── SignupPage.js
│           ├── ProductsPage.js
│           ├── CartPage.js
│           └── CheckoutPage.js
├── docs/
│   └── TESTING_PLAN.md          # Manual test plan & exploratory notes
├── cypress.config.js
├── package.json
└── README.md
```

---

## How to Run Locally

### 1. Install dependencies
```bash
npm install
```

### 2. Open Cypress GUI (interactive)
```bash
npm run cy:open
```

### 3. Run all tests headlessly
```bash
npm run cy:run
```

### 4. Run a specific suite
```bash
npm run cy:run:auth        # Authentication tests
npm run cy:run:products    # Product tests
npm run cy:run:cart        # Cart tests
npm run cy:run:checkout    # Checkout tests
npm run cy:run:api         # All API tests
```

---

## Test Coverage

### UI Tests (~20 scenarios)

| Suite | Scenarios |
|---|---|
| **Auth** | Login/logout with valid credentials, error messages for wrong password and non-existent email, new user registration, duplicate email rejection |
| **Products** | All-products page, product detail view, search by exact/broad term, empty search results, category filter, brand filter |
| **Cart** | Empty cart state, add from listing, add from detail, remove item, add multiple products |
| **Checkout** | Guest redirect to login, delivery address display, full order placement with payment |

### API Tests (4 scenarios)

| Suite | Scenarios |
|---|---|
| **API** | GET productsList → 200, GET brandsList → 200, POST verifyLogin con credenciales válidas → 200, POST verifyLogin con credenciales inválidas → 403 |

---

## Design Decisions

- **Page Object Model**: each page has a dedicated class exposing fluent-chainable methods; test files are kept free of selectors.
- **`cy.session()`**: login sessions are cached across tests in the same spec, cutting repeated UI logins.
- **Programmatic user lifecycle**: test accounts are created via `POST /api/createAccount` before each suite and deleted via `DELETE /api/deleteAccount` after, keeping the remote state clean.
- **Dynamic emails**: `Date.now()` suffix on every test email prevents collisions between parallel runs.
- **`force: true` only where justified**: used only on product-card hover buttons where the overlay is CSS-only.

---

## Possible Improvements

- Add **Allure or Mochawesome** reporting for richer test output.
- Expand **viewport testing** (mobile 375px, tablet 768px) using `cy.viewport()`.
- Add **visual regression** snapshots with `cypress-image-diff`.
- Expand checkout to cover invalid card inputs and form validation.
- Add **accessibility checks** with `cypress-axe`.
- Stub ad iframes to reduce flakiness on slow networks.

---

## CI / CD

GitHub Actions runs each suite in parallel (matrix strategy) on every push to `main`/`develop` and on pull requests. Screenshots and videos are uploaded as artifacts on failure.

See [.github/workflows/cypress.yml](.github/workflows/cypress.yml).
