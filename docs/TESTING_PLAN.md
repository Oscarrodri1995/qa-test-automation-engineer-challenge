# Testing Plan – automationexercise.com

## Scope

This plan covers the primary user flows of the automationexercise.com e-commerce platform, focusing on the areas most critical to business value and most likely to break under regression.

---

## Risk Assessment

| Area | Risk | Priority |
|---|---|---|
| Authentication | High — gate to most features | P1 |
| Cart & Checkout | High — core revenue flow | P1 |
| Product search/filter | Medium — discoverability | P2 |
| API contracts | Medium — frontend depends on stability | P2 |
| Contact Us form | Low — not on critical path | P3 |

---

## Test Scenarios

### 1. Authentication

| ID | Scenario | Type | Priority |
|---|---|---|---|
| A-01 | Register with valid unique data | UI Happy Path | P1 |
| A-02 | Register with existing email → error | UI Negative | P1 |
| A-03 | Login with valid credentials | UI Happy Path | P1 |
| A-04 | Login with wrong password → error | UI Negative | P1 |
| A-05 | Login with non-existent email → error | UI Negative | P1 |
| A-06 | Logout clears session | UI Happy Path | P1 |
| A-07 | Session persists after page refresh | UI Edge | P2 |
| A-08 | Register with empty name field | UI Validation | P2 |
| A-09 | Register with malformed email | UI Validation | P2 |
| A-10 | Very long password input | UI Edge | P3 |

### 2. Products

| ID | Scenario | Type | Priority |
|---|---|---|---|
| P-01 | All products page loads correctly | UI Happy Path | P1 |
| P-02 | Search returns relevant results | UI Happy Path | P1 |
| P-03 | Search with no results shows empty state | UI Edge | P2 |
| P-04 | Product detail shows name, price, category | UI Happy Path | P1 |
| P-05 | Category filter narrows results | UI Happy Path | P2 |
| P-06 | Brand filter narrows results | UI Happy Path | P2 |
| P-07 | Search is case-insensitive | UI Edge | P2 |
| P-08 | Changing quantity before adding to cart | UI Happy Path | P2 |

### 3. Cart

| ID | Scenario | Type | Priority |
|---|---|---|---|
| C-01 | Add product from listing | UI Happy Path | P1 |
| C-02 | Add product from detail page | UI Happy Path | P1 |
| C-03 | Remove product from cart | UI Happy Path | P1 |
| C-04 | Empty cart shows correct message | UI Edge | P2 |
| C-05 | Cart persists after page reload | UI Edge | P2 |
| C-06 | Add same product twice → quantity increments | UI Edge | P2 |
| C-07 | Add multiple different products | UI Happy Path | P2 |
| C-08 | Cart badge count updates correctly | UI Visual | P3 |

### 4. Checkout

| ID | Scenario | Type | Priority |
|---|---|---|---|
| CH-01 | Guest redirected to login on checkout | UI Happy Path | P1 |
| CH-02 | Logged-in user sees address at checkout | UI Happy Path | P1 |
| CH-03 | Complete checkout and confirm order | UI Happy Path | P1 |
| CH-04 | Invalid card number shows validation | UI Negative | P2 |
| CH-05 | Empty payment form shows validation | UI Negative | P2 |
| CH-06 | Order appears in account history | UI Happy Path | P2 |

### 5. API

| ID | Endpoint | Scenario | Priority |
|---|---|---|---|
| API-01 | GET /api/productsList | Returns 200 with products array | P1 |
| API-02 | GET /api/brandsList | Returns 200 with brands array | P1 |
| API-03 | POST /api/verifyLogin | Valid credentials → 200 | P1 |
| API-04 | POST /api/verifyLogin | Wrong password → 403 | P1 |

---

## Exploratory Testing Notes

### Areas to investigate manually
- **Ad iframe interactions**: the site serves ads that occasionally overlap buttons; test with ads blocked vs. unblocked.
- **Slow network conditions**: use DevTools throttling to verify loaders and timeouts behave gracefully.
- **Browser back button**: navigate away from checkout and return; verify cart and form state.
- **Concurrent sessions**: open two browser tabs, add to cart in one, verify the other updates.
- **Account deletion side-effects**: after deleting account, verify the session is terminated and attempts to access `/account` redirect correctly.
- **Special characters in name/address fields**: emojis, accented characters, SQL-like strings.
- **Mobile layout**: navbar collapses to hamburger; verify all flows work on 375px viewport.

---

## Out of Scope

- Payment gateway integration (the site uses a mock payment form).
- Email delivery verification (confirmation emails).
- Performance / load testing.
- Backend / database-level testing.
