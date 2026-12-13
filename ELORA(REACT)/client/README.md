# ELORA - React client

    npm install
    npm run dev      # http://localhost:5173
    npm test         # automated UI tests

## Components (src/components)
Navbar, Footer, AnnounceBar, ProductCard, Stars, Newsletter, Toast, PasswordInput, AuthShell, Link

## Pages (src/pages)
HomePage, ProductsPage, ProductDetailPage, CartPage, CheckoutPage, LoginPage, SignupPage, OrderSuccessPage

## Where state is used (useState)
| State | Where | Purpose |
|---|---|---|
| page | App | which page is showing (simple navigation) |
| cart, coupon | App | shopping bag items and promo code |
| user, users | App | signed-in user / registered accounts (in memory) |
| reviews | App | reviews per product |
| toast | App | "added to bag" message (auto-hides with useEffect) |
| categories, priceRanges, concerns, sort, currentPage | ProductsPage | filters, sorting, pagination |
| qty, size, activeImg, review form | ProductDetailPage | quantity, size, gallery image, write-a-review form |
| code, couponMsg | CartPage | coupon box |
| form, shippingMethod, payment, card, errors | CheckoutPage | checkout form + validation |
| menuOpen | Navbar | mobile menu |
| email, status | Newsletter | subscribe form |
| visible | PasswordInput | show / hide password |

Note: data is in memory, so refreshing the browser resets the cart and accounts.
