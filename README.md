# MAISON — Luxury E-Commerce

A production-ready e-commerce web application built with **Next.js 14**, **Tailwind CSS**, and **TypeScript**.

## Features

- 🛍️ **Product catalog** with filtering, sorting, and category browsing
- 🛒 **Cart system** with real-time updates and drawer UI
- 🔍 **Product detail pages** with size/color selection
- 💳 **Multi-step checkout** (Information → Shipping → Payment)
- 📱 **Fully responsive** mobile-first design
- ⚡ **Next.js App Router** with server/client components
- 🎨 **Custom Tailwind design system** with luxury aesthetic
- 🌐 **Vercel-ready** zero-config deployment

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 | Framework (App Router) |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Lucide React | Icons |
| Vercel | Deployment |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts + cart provider
│   ├── page.tsx            # Homepage (hero, categories, featured)
│   ├── globals.css         # Tailwind base + custom utilities
│   ├── products/
│   │   ├── page.tsx        # Products listing with filter/sort
│   │   └── [id]/page.tsx   # Product detail page
│   ├── cart/page.tsx       # Shopping cart page
│   └── checkout/page.tsx   # Multi-step checkout
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav with cart badge
│   │   └── Footer.tsx      # Footer with newsletter
│   ├── product/
│   │   └── ProductCard.tsx # Product card with quick-add
│   └── ui/
│       └── CartDrawer.tsx  # Slide-in cart drawer
├── data/
│   └── products.ts         # Product data + helpers
├── lib/
│   └── cart-context.tsx    # Cart state management (useReducer)
└── types/
    └── index.ts            # TypeScript interfaces
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production

```bash
npm run build
npm start
```

## Deploy on Vercel

### Option A: One-click via GitHub (recommended)

1. Push this project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Done! Your site is live in ~1 minute

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from project root
vercel

# Follow the prompts:
# ? Set up and deploy? Y
# ? Which scope? (your account)
# ? Link to existing project? N
# ? What's your project name? maison-shop
# ? In which directory is your code? ./
# → Auto-detected Next.js — deploying...
```

### Option C: GitHub Actions (CI/CD)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 20
      - run: npm ci
      - run: npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## Environment Variables

For production, you may want to add:

```bash
# .env.local (not committed to git)
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app

# Payment gateway (e.g., Stripe)
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

Add these in Vercel: **Project Settings → Environment Variables**

## Customization

### Add Products
Edit `src/data/products.ts` — add objects to the `products` array.

### Change Colors
Edit `tailwind.config.ts` under `theme.extend.colors`.

### Add Payment Processing
Integrate [Stripe](https://stripe.com) or [Omise](https://www.omise.co) (Thai payment gateway) by installing their SDK and creating an API route at `src/app/api/payment/route.ts`.

## License

MIT — free to use for personal and commercial projects.
