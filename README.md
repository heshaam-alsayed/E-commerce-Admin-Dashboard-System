# E-Commerce Admin Dashboard

A React admin panel for managing an online store. It connects to the **E-Commerce Backend** REST API and lets an admin manage products, orders, customers, coupons, settings, and store pages from one place.

**Backend repo:** [E-commerce-Backend](https://github.com/heshaam-alsayed/E-commerce-Backend)

---

## What this project does

- Admin login, email verification, forgot/reset password
- Dashboard with charts and store analytics
- Add, edit, and view products and product variants
- Manage catalog: categories, subcategories, collections
- Manage orders, order details, invoices, and order tracking
- Manage customers, users, and roles
- Coupons, partners, and reviews
- Shipping, general, and notification settings
- Notifications inbox and admin profile
- Page builder for banner, products, and text sections
- PDF invoices and image-based page export

---

## Tech stack

- **React 19** and **Vite 8**
- **React Router 7** (pages and guards)
- **Tailwind CSS 4**, **MUI**, **shadcn/ui**, **Radix UI**
- **TanStack Query** (server data) and **TanStack Table** (tables)
- **React Hook Form** and **Zod** (forms/validation)
- **Axios** (API calls with token interceptor)
- **Chart.js** and **react-chartjs-2** (charts)
- **jspdf**, **html-to-image** (invoices/export)
- **react-hot-toast**, **sonner** (notifications)
- **framer-motion**, **lucide-react**, **date-fns**
- **next-themes** (light/dark theme)

---

## Project structure

```text
.
├── src/
│   ├── main.jsx                 # App entry point
│   ├── App.jsx                  # App shell + routes
│   ├── routes/                  # Route definitions and guards
│   ├── pages/                   # Screens grouped by feature
│   │   ├── auth/                # Login, verify, forgot/reset password
│   │   ├── dashboard/           # Dashboard and charts
│   │   ├── product/             # Products and create/edit form
│   │   ├── category/            # Categories
│   │   ├── subcategory/         # Subcategories
│   │   ├── collection/          # Collections
│   │   ├── orders/              # Orders, details, invoice, tracking
│   │   ├── customer/            # Customers
│   │   ├── users/               # Users and user details
│   │   ├── user&roleManagement/ # Roles
│   │   ├── coupon/              # Coupons
│   │   ├── partner/             # Partners
│   │   ├── review/              # Reviews
│   │   ├── settings/            # General, notification, shipping settings
│   │   ├── page/                # Pages and page builder sections
│   │   ├── notification/        # Notifications
│   │   └── Invoice/             # Invoices
│   ├── components/
│   │   ├── layouts/             # Admin layout/sidebar/header
│   │   ├── context/             # React context providers by feature
│   │   ├── ui/                  # Reusable UI components
│   │   ├── hooks/               # Shared hooks
│   │   ├── filters/             # Table filters
│   │   ├── products/            # Product form pieces
│   │   └── Api/                 # Axios client and token handling
│   ├── CustomHooks/             # Extra reusable hooks
│   ├── lib/                     # Helpers and validation
│   └── assets/                  # Images and styles
├── public/                      # Static files
└── .env                         # Environment variables (see below)
```

---

## Pages

The app has public auth pages and protected admin pages. Routes below are relative to the site root.

| Area | Main routes | What they do |
| --- | --- | --- |
| **Auth (public)** | `/auth`, `/auth/verify-email`, `/forgot-password`, `/reset-password/:token` | Log in, verify email, reset password. |
| **Access** | `/unauthorized`, `*` | Access denied and 404 pages. |
| **Dashboard** | `/admin`, `/admin/dashboard` | Store overview and charts. |
| **Products** | `/admin/commerce/products`, `/new`, `/update/:id`, `/product-details/:id` | List, create, edit, and view products. |
| **Commerce** | `/admin/commerce/reviews`, `/admin/commerce/customers` | Manage reviews and customers. |
| **Orders** | `/admin/commerce/orders`, `/order-details/:orderId`, `/order-invoice/:orderId`, `/admin/order-track`, `/admin/commerce/invoices` | View orders, details, invoices, and tracking. |
| **Catalog** | `/admin/catalog-collection`, `/catalog-category`, `/catalog-subcategory` | Manage collections, categories, subcategories. |
| **Settings** | `/admin/settings-general`, `/settings-notification`, `/settings-shipping`, `/settings-roles`, `/admin/system-settings/*` | Control store settings and roles. |
| **Marketing** | `/admin/marketing-coupons`, `/marketing-partner`, `/marketing-partner/:id` | Manage coupons and partners. |
| **Pages** | `/admin/pages`, `/pages/:pageId/builder`, `/pages/:pageId/view` | Build and preview store pages. |
| **System** | `/admin/profile`, `/system/notifications`, `/system/users`, `/system/users/user-details/:id` | Admin profile, notifications, and user management. |

`:id` means a specific item. Most `/admin/*` pages require an admin token; otherwise the app redirects to login or the unauthorized page.

---

## Environment variables

Fill in the values in `.env`. Below is what each name controls (no values shown).

| Variable | What it is for |
| --- | --- |
| `VITE_SERVER_URL` | Base URL of the E-Commerce Backend API (for example the API prefix). Used by the Axios client for all requests. |
| `VITE_NOTIFICATION_SETTINGS_KEY` | Key used by the notification settings screen to load/save that setting. |
| `VITE_GENERAL_SETTINGS_KEY` | Key used by the general settings screen to load/save that setting. |

> Keep real values out of Git. Only `VITE_*` variables are exposed to the browser.

---

## How to run it

You need **Node.js 18+**. The backend API should also be running.

```bash
# 1. Clone the project
git clone https://github.com/heshaam-alsayed/E-commerce-Admin-Dashboard-System.git
cd E-commerce-Admin-Dashboard-System

# 2. Install packages
npm install

# 3. Fill in your .env values
#    VITE_SERVER_URL should point to your running backend

# 4. Start the app
npm run dev
```

Open **http://localhost:5173** in your browser.

Other commands:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # check the code
```

---

## How to use it

1. Start the [backend](https://github.com/heshaam-alsayed/E-commerce-Backend).
2. Start this frontend with `npm run dev`.
3. Log in with an admin account created in the backend.
4. After login, the token is stored in the browser and sent with each API request as a Bearer token.
5. Use the sidebar to manage products, orders, customers, settings, and pages.

---

## Links

- **Repository:** [github.com/heshaam-alsayed/E-commerce-Admin-Dashboard-System](https://github.com/heshaam-alsayed/E-commerce-Admin-Dashboard-System)
- **Backend:** [github.com/heshaam-alsayed/E-commerce-Backend](https://github.com/heshaam-alsayed/E-commerce-Backend)
