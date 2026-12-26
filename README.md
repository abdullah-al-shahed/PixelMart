# PixelMart

## Purpose
PixelMart is a multi-vendor marketplace for digital products such as templates, UI kits, source code, graphics, e-books, and presentations. The client is a Next.js application that lets creators list digital products and buyers discover, purchase, and download them through an Express API backend.

## Live URL
- Client (live): https://pixelmart-shope.vercel.app
- Server repository: https://github.com/abdullah-al-shahed/pixelmart-server

## Key Features

### Public Pages
- Home page with featured products and trending products loaded from the API.
- Home sections including hero, AI recommendation, featured creators, customer reviews, why choose, how it works, and become-a-seller call to action.
- Explore products page with server-side search, filters (category, price range, rating, file type), sorting, and pagination.
- Product details page with gallery, pricing/discount display, seller link, product facts, tags, and reviews section.
- Public seller profile page (`/sellers/[id]`).
- Static/info pages: About, Contact, Privacy Policy, Terms & Conditions, and Unauthorized.

### Buyer
- Register and log in with email/password or Google.
- AI product recommendation assistant (sends a prompt to the API and shows recommended products).
- Add products to cart (client-side cart stored in browser local storage).
- Checkout flow that syncs cart items with current product data before payment.
- Stripe payment redirect from checkout (server creates checkout session).
- Payment result pages: success, failed, and cancelled.
- Buyer dashboard: overview, my purchases, purchase/order detail, my reviews, and profile.
- Download purchased digital products from the buyer order flow.

### Seller
- Become-a-seller application form (store details, main category, contact email, optional portfolio link) with application status handling (pending/rejected/approved).
- Seller dashboard: overview, my products, add product, edit product, sales, earnings, reviews, and profile.
- Product management screens for creating and editing/listing seller products.

### Admin
- Admin dashboard: overview/stats and charts.
- User management and user detail pages.
- Seller application review page.
- Product moderation page.
- Category management page.
- Orders list and order detail pages.
- Payments page.
- Reviews moderation page.
- Admin profile page.

## Tech Stack

| Package | Purpose |
|---|---|
| `next` (16.5.3) | React framework (App Router) for routing, server components, and rendering. |
| `react` / `react-dom` (19.3.1) | UI library and DOM renderer. |
| `better-auth` | Authentication framework (email/password, Google, JWT plugin, client/react integration). |
| `mongodb` | MongoDB client used by the Better Auth MongoDB adapter. |
| `@supabase/supabase-js` | Supabase client used for signed file/image uploads to Supabase Storage. |
| `lucide-react` | Icon components used across the UI. |
| `motion` | Animation library (installed dependency). |
| `next-themes` | Theme management utilities (installed dependency). |
| `react-aria-components` | Accessible UI primitives (installed dependency). |
| `shadcn` | shadcn UI tooling/package (installed dependency). |
| `sonner` | Toast notifications. |
| `class-variance-authority` | Utility for variant-based component styling. |
| `cn` | Class name utility package (installed dependency). |
| `tailwindcss` | Utility-first CSS framework (dev dependency). |
| `@tailwindcss/turbopack` | Tailwind/Turbopack integration (dev dependency). |
| `tw-animate-css` | Animation utility CSS package. |
| `typescript` | TypeScript language support. |
| `eslint` / `eslint-config-next` | Linting and Next.js ESLint configuration. |
| `babel-plugin-react-compiler` | React compiler Babel plugin (dev dependency). |

## Environment Variables
Environment variable names used in the code (do not commit real values):

| Name | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string used by Better Auth's MongoDB adapter. |
| `DB_NAME` | MongoDB database name used by Better Auth (defaults to `pixelmart` if not set). |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID for Better Auth Google sign-in. |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret for Better Auth Google sign-in. |
| `NEXT_PUBLIC_API_URL` | Base URL of the PixelMart Express API including the `/api/v1` prefix. |
| `BETTER_AUTH_URL` | Public base URL of this client app (for example `https://<client-domain>`, no trailing slash). Better Auth uses it as the base and JWT issuer URL; the Express server's `BETTER_AUTH_URL` must be exactly the same. |
| `BETTER_AUTH_SECRET` | Secret used by Better Auth to sign sessions and tokens. |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL used to create the Supabase client for uploads. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key used by the Supabase client for signed uploads. |

Notes:
- Better Auth is configured in `src/lib/auth.ts` and exposed via `src/app/api/auth/[...all]/route.ts`. Any additional Better Auth runtime secrets/URLs required by your deployment should be configured according to your Better Auth setup, but only the variables above are directly referenced in this codebase.

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Create `.env.local`
Copy `.env.example` to `.env.local` and fill in the values.

Example (names only):
```env
MONGODB_URI=
DB_NAME=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
BETTER_AUTH_URL=
BETTER_AUTH_SECRET=
```

### 3. Run development server
```bash
npm run dev
```

### 4. Build and start
```bash
npm run build
npm run start
```

### Lint
```bash
npm run lint
```

## Folder Structure Overview

### `src/app` (routes)
- `layout.tsx`, `globals.css`, `error.tsx`, `loading.tsx`, `not-found.tsx`: app shell and global UI states.
- `api/auth/[...all]/route.ts`: Better Auth Next.js route handler (`GET`, `POST`).
- `(auth)/login/page.tsx`, `(auth)/login/login-form.tsx`: login page and client login form.
- `(auth)/register/page.tsx`: registration page.
- `(public)/layout.tsx`: public layout wrapped with site shell.
- `(public)/page.tsx`: home page.
- `(public)/products/page.tsx`: explore products listing (search/filter/sort/pagination).
- `(public)/products/[id]/page.tsx`: product details page.
- `(public)/sellers/[id]/page.tsx`: public seller profile.
- `(public)/about/page.tsx`, `(public)/contact/page.tsx`, `(public)/privacy/page.tsx`, `(public)/terms/page.tsx`: static/info pages.
- `(public)/unauthorized/page.tsx`: unauthorized access page.
- `(protected)/layout.tsx`: protected layout wrapped with site shell (UI layout; auth/role enforcement is handled by specific pages/actions/components and dashboard layouts).
- `(protected)/cart/page.tsx`: cart page.
- `(protected)/checkout/page.tsx`: checkout page.
- `(protected)/payment/success/page.tsx`: payment success page.
- `(protected)/payment/failed/page.tsx`: payment failed page.
- `(protected)/payment/cancelled/page.tsx`: payment cancelled page.
- `(protected)/become-seller/page.tsx`: seller application page.
- `dashboard/page.tsx`: redirects to role-specific dashboard (`/dashboard/{role}`).

#### Dashboard routes (role-based)
- `dashboard/buyer/layout.tsx`: requires `buyer` role and renders buyer dashboard shell.
- `dashboard/buyer/page.tsx`: buyer overview.
- `dashboard/buyer/purchases/page.tsx`: buyer purchases list.
- `dashboard/buyer/purchases/[id]/page.tsx`: buyer purchase/order detail.
- `dashboard/buyer/reviews/page.tsx`: buyer reviews.
- `dashboard/buyer/profile/page.tsx`: buyer profile.
- `dashboard/seller/layout.tsx`: requires `seller` role and renders seller dashboard shell.
- `dashboard/seller/page.tsx`: seller overview.
- `dashboard/seller/products/page.tsx`: seller product list/management.
- `dashboard/seller/products/add/page.tsx`: add product.
- `dashboard/seller/products/[id]/edit/page.tsx`: edit product.
- `dashboard/seller/sales/page.tsx`: seller sales.
- `dashboard/seller/earnings/page.tsx`: seller earnings.
- `dashboard/seller/reviews/page.tsx`: seller reviews.
- `dashboard/seller/profile/page.tsx`: seller profile.
- `dashboard/admin/layout.tsx`: requires `admin` role and renders admin dashboard shell.
- `dashboard/admin/page.tsx`: admin overview.
- `dashboard/admin/users/page.tsx`: admin users list.
- `dashboard/admin/users/[id]/page.tsx`: admin user detail.
- `dashboard/admin/sellers/page.tsx`: seller applications moderation.
- `dashboard/admin/products/page.tsx`: product moderation.
- `dashboard/admin/categories/page.tsx`: category management.
- `dashboard/admin/orders/page.tsx`: orders list.
- `dashboard/admin/orders/[id]/page.tsx`: order detail.
- `dashboard/admin/payments/page.tsx`: payments.
- `dashboard/admin/reviews/page.tsx`: review moderation.
- `dashboard/admin/profile/page.tsx`: admin profile.

### `src/components` (main groups)
- `components/layout/`: site shell, navbar, footer, prose page wrapper.
- `components/home/`: home page sections (hero, AI recommend, featured creators, reviews, product sections, etc.).
- `components/products/`: explore filters/search/sort/pagination/results/cards/gallery and purchase actions.
- `components/cart/`: cart view, checkout view, order summary, payment success view.
- `components/reviews/`: review section and star input.
- `components/buyer/`: buyer dashboard views (overview, purchases, order detail, reviews, download button).
- `components/seller/`: seller dashboard views and product form/become-seller view.
- `components/admin/`: admin dashboard views, moderation tables/modals, charts.
- `components/dashboard/`: shared dashboard shell, stat card, bar chart.
- `components/profile/`: profile form.
- `components/sellers/`: public seller profile view.
- `components/contact/`: contact form.
- `components/shared/`: reusable UI helpers (avatar, badges, uploader inputs, confirm dialog, etc.).
- `components/ui/`: base UI components (button, card, input, label, textarea, sonner).

## Authentication and Roles
- Authentication is implemented with Better Auth (`src/lib/auth.ts`) using:
  - Email/password authentication (`emailAndPassword.enabled = true`, minimum password length 6).
  - Google social login (`socialProviders.google` with `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`).
  - JWT plugin (`jwt()`), and client-side JWT plugin (`jwtClient()` in `src/lib/auth-client.ts`).
- The Better Auth API is served by the Next.js route handler at `src/app/api/auth/[...all]/route.ts`.
- The client API helper (`src/lib/api.ts`) gets a token with `authClient.token()` and sends it to the Express API as `Authorization: Bearer <token>` when `auth` is enabled (default).
- User role/status fields are defined as Better Auth additional fields with `input: false` (`role` default `buyer`, `status` default `active`), so role and status are not set from client input. Access is also enforced in the app by server-side role checks (`requireRole`) and by backend API authorization.
- Roles used in the app: `buyer`, `seller`, `admin`.

## Route Access

| Route(s) | Access | Notes |
|---|---|---|
| `/`, `/products`, `/products/[id]`, `/sellers/[id]`, `/about`, `/contact`, `/privacy`, `/terms`, `/unauthorized` | Public | Public pages under `(public)`. |
| `/login`, `/register` | Public (auth pages) | Login/register screens; login supports redirect query param. |
| `/cart`, `/checkout`, `/payment/success`, `/payment/failed`, `/payment/cancelled`, `/become-seller` | Private (login required for protected flows) | Placed under `(protected)`; actions like checkout/download/profile operations require authenticated API calls/token. |
| `/dashboard` | Private | Redirects authenticated users to their role dashboard; unauthenticated users are redirected to `/login`. |
| `/dashboard/buyer/*` | Role-only (`buyer`) | Enforced by `requireRole("buyer")` in buyer dashboard layout. |
| `/dashboard/seller/*` | Role-only (`seller`) | Enforced by `requireRole("seller")` in seller dashboard layout. |
| `/dashboard/admin/*` | Role-only (`admin`) | Enforced by `requireRole("admin")` in admin dashboard layout. |

## Admin Access

The admin dashboard is protected and its credentials are not published in this repository.

- **Course evaluators:** the admin credentials are provided in the project submission form.
- **Recruiters and other reviewers:** if you would like to explore the admin dashboard, please email **alshahed.dev@gmail.com** with the subject "PixelMart admin access" and I will share a demo login.

Buyer and seller features can be tried without admin access by registering a normal account on the live site.
