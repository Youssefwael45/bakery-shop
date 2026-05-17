# 🧁 Bakery App — Complete Button Catalog

## Color Legend (CSS Classes)

| Class | Color | Hex |
|---|---|---|
| `btn-primary` / `btn btn-primary` | Blue | `#0284c7` |
| `btn-save` | Green | `#10b981` |
| `btn-secondary-form` | White + gray border | `#ffffff` / border `#d1d5db` |
| `btn-icon` (✏️ Edit) | Blue icon | `#0284c7` |
| `btn-icon` (🗑️ Delete) | Red icon | `#dc3545` |
| `btn-login` | Defined in `login-style.css` (separate file) | See login page |

---

## 📄 Login Page (`/login`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Sign In** | Center — bottom of the login form | Submits the login form, authenticates user, redirects to Dashboard on success | Defined in `login-style.css` (`.btn-login`) |

---

## 🏠 Home / Dashboard (`/`)

> No buttons on this page — it only shows stat cards (Users, Products, Orders, Reviews, Payments, Deliveries).

---

## 👥 Users List (`/users`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **+ Add User** | Top-right (page header) | Navigates to `/users/create` | Blue `#0284c7` |
| 2 | ✏️ *Edit icon* | Actions column — each row | Navigates to `/users/edit/:id` | Blue icon `#0284c7` |
| 3 | 🗑️ *Delete icon* | Actions column — each row (next to Edit) | Asks for confirmation, then deletes the user | Red icon `#dc3545` |

---

## ➕ Create User (`/users/create`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/users` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, creates the user, redirects to `/users` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/users` without saving | White with gray border |

---

## ✏️ Edit User (`/users/edit/:id`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/users` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, updates the user, redirects to `/users` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/users` without saving | White with gray border |

---

## 🛍️ Products List (`/products`)

> **Note:** Edit & Delete buttons only appear for Admin/Manager users.

| # | Button Label | Position | Who sees it | What it does | Color |
|---|---|---|---|---|---|
| 1 | **+ Add Product** | Top-right (page header) | Admin/Manager only | Navigates to `/products/create` | Blue `#0284c7` |
| 2 | ✏️ *Edit icon* | Actions column — each row | Admin/Manager only | Navigates to `/products/edit/:id` | Blue icon `#0284c7` |
| 3 | 🗑️ *Delete icon* | Actions column — each row | Admin/Manager only | Asks for confirmation, then deletes the product | Red icon `#dc3545` |

---

## ➕ Create Product (`/products/create`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/products` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, creates the product, redirects to `/products` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/products` without saving | White with gray border |

---

## ✏️ Edit Product (`/products/edit/:id`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/products` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, updates the product, redirects to `/products` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/products` without saving | White with gray border |

---

## 📋 Orders List (`/orders`)

> **Note:** Edit & Delete buttons only appear for Admin/Manager users. All users see the Add/Place Order button.

| # | Button Label | Position | Who sees it | What it does | Color |
|---|---|---|---|---|---|
| 1 | **+ Add Order** (Admin) / **+ Place Order** (User) | Top-right (page header) | Everyone | Navigates to `/orders/create` | Blue `#0284c7` |
| 2 | ✏️ *Edit icon* | Actions column — each row | Admin/Manager only | Navigates to `/orders/edit/:id` | Blue icon `#0284c7` |
| 3 | 🗑️ *Delete icon* | Actions column — each row | Admin/Manager only | Asks for confirmation, then deletes the order | Red icon `#dc3545` |

---

## ➕ Create Order (`/orders/create`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/orders` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, creates the order, redirects to `/orders` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/orders` without saving | White with gray border |

---

## ✏️ Edit Order (`/orders/edit/:id`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/orders` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, updates the order, redirects to `/orders` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/orders` without saving | White with gray border |

---

## 💳 Payments List (`/payments`)

> **Note:** Edit & Delete buttons only appear for Admin/Manager users.

| # | Button Label | Position | Who sees it | What it does | Color |
|---|---|---|---|---|---|
| 1 | **+ Add Payment** | Top-right (page header) | Admin/Manager only | Navigates to `/payments/create` | Blue `#0284c7` |
| 2 | ✏️ *Edit icon* | Actions column — each row | Admin/Manager only | Navigates to `/payments/edit/:id` | Blue icon `#0284c7` |
| 3 | 🗑️ *Delete icon* | Actions column — each row | Admin/Manager only | Asks for confirmation, then deletes the payment | Red icon `#dc3545` |

---

## ➕ Create Payment (`/payments/create`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/payments` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, creates the payment, redirects to `/payments` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/payments` without saving | White with gray border |

---

## ✏️ Edit Payment (`/payments/edit/:id`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/payments` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, updates the payment, redirects to `/payments` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/payments` without saving | White with gray border |

---

## ⭐ Reviews List (`/reviews`)

> **Note:** Edit & Delete buttons appear for Admin/Manager users AND for the review's own author.

| # | Button Label | Position | Who sees it | What it does | Color |
|---|---|---|---|---|---|
| 1 | **+ Add Review** | Top-right (page header) | Everyone | Navigates to `/reviews/create` | Blue `#0284c7` |
| 2 | ✏️ *Edit icon* | Actions column — each row | Admin/Manager + review owner | Navigates to `/reviews/edit/:id` | Blue icon `#0284c7` |
| 3 | 🗑️ *Delete icon* | Actions column — each row | Admin/Manager + review owner | Asks for confirmation, then deletes the review | Red icon `#dc3545` |

---

## ➕ Create Review (`/reviews/create`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/reviews` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, creates the review, redirects to `/reviews` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/reviews` without saving | White with gray border |

---

## ✏️ Edit Review (`/reviews/edit/:id`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/reviews` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, updates the review, redirects to `/reviews` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/reviews` without saving | White with gray border |

---

## 🚚 Delivery List (`/delivery`)

> **Note:** Edit & Delete buttons only appear for Admin/Manager users.

| # | Button Label | Position | Who sees it | What it does | Color |
|---|---|---|---|---|---|
| 1 | **+ Add Delivery** | Top-right (page header) | Admin/Manager only | Navigates to `/delivery/create` | Blue `#0284c7` |
| 2 | ✏️ *Edit icon* | Actions column — each row | Admin/Manager only | Navigates to `/delivery/edit/:id` | Blue icon `#0284c7` |
| 3 | 🗑️ *Delete icon* | Actions column — each row | Admin/Manager only | Asks for confirmation, then deletes the delivery | Red icon `#dc3545` |

---

## ➕ Create Delivery (`/delivery/create`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/delivery` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, creates the delivery, redirects to `/delivery` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/delivery` without saving | White with gray border |

---

## ✏️ Edit Delivery (`/delivery/edit/:id`)

| # | Button Label | Position | What it does | Color |
|---|---|---|---|---|
| 1 | **Back to List** | Top-right (page header) | Navigates back to `/delivery` | White with gray border |
| 2 | **Save** | Bottom-left of form actions | Submits the form, updates the delivery, redirects to `/delivery` | Green `#10b981` |
| 3 | **Cancel** | Bottom — next to Save | Navigates back to `/delivery` without saving | White with gray border |

---

## 📊 Summary — Button Types Used Across the App

| Button Type | Color | Used For |
|---|---|---|
| `btn btn-primary` | 🔵 Blue `#0284c7` | "+ Add ..." buttons on all list pages (top-right) |
| `btn-save` | 🟢 Green `#10b981` | "Save" submit button on all create/edit forms |
| `btn-secondary-form` | ⬜ White + gray border | "Back to List" and "Cancel" on all create/edit forms |
| `btn-icon` + blue SVG | 🔵 Blue `#0284c7` | Edit (pencil) icon in table action columns |
| `btn-icon` + red SVG | 🔴 Red `#dc3545` | Delete (trash) icon in table action columns |
| `btn-login` (login-style.css) | Custom | "Sign In" on the Login page |
