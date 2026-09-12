# Toko-On Bandung

An elegant dark-themed ecommerce store built with modern web technologies.

## Tech Stack

- **Framework**: Astro (Hybrid Mode)
- **Styling**: Tailwind CSS
- **State Management**: Nano Stores with Persistent Storage
- **Deployment**: Cloudflare Adapter
- **Language**: TypeScript/JavaScript

## Features

✨ **Dark Theme**: Beautiful dark UI (#090d16) for a modern aesthetic

🛒 **Shopping Cart**: Client-side persistent cart using Nano Stores

📦 **Product Management**: Dynamic product pages with detailed information

🚀 **Performance**: Optimized with Astro's hybrid rendering

☁️ **Cloud Deployment**: Ready for Cloudflare deployment

📱 **Responsive**: Fully responsive design for all devices

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.astro    # Navigation bar with cart counter
│   └── Footer.astro    # Footer component
├── layouts/            # Layout templates
│   └── MainLayout.astro # Main layout with navbar and footer
├── pages/              # Page routes
│   ├── index.astro     # Home page
│   ├── checkout.astro  # Checkout page
│   └── product/
│       └── [slug].astro # Dynamic product page
├── store/              # State management
│   └── cart.ts         # Cart store with Nano Stores
└── styles/             # Global styles
    └── global.css      # Tailwind directives and custom styles
```

## Getting Started

### Prerequisites

- Node.js 18.17.0 or higher
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd toko-on-bandung
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run preview
```

## Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

### Cloudflare Deployment

1. Install Wrangler CLI:
```bash
npm install -g wrangler
```

2. Authenticate:
```bash
wrangler login
```

3. Deploy:
```bash
npm run build
wrangler deploy
```

## Cart Store Usage

The cart store is built with Nano Stores and persists to localStorage.

### Adding Items to Cart

```typescript
import { addToCart } from '@/store/cart';

addToCart({
  id: 'product-1',
  name: 'Premium Product',
  price: 99.99,
  size: 'M',
  color: 'Black',
  weight: 250, // grams
  quantity: 1
});
```

### Accessing Cart Data

```typescript
import { cartStore } from '@/store/cart';

const unsubscribe = cartStore.subscribe((cart) => {
  console.log('Cart updated:', cart);
});
```

## Styling

The project uses Tailwind CSS with a custom dark color scheme:

- `bg-dark-bg`: #090d16 (main background)
- `bg-dark-primary`: #1a1f2e (primary surface)
- `bg-dark-secondary`: #2d3748 (secondary surface)
- `bg-dark-accent`: #4f46e5 (accent color)

## Production Readiness

✅ TypeScript strict mode enabled
✅ ESLint configuration
✅ Environment variable support
✅ Error boundary considerations
✅ Performance optimizations
✅ SEO-friendly meta tags

## Contributing

Contributions are welcome! Please ensure:

- Code follows production guidelines
- Changes are tested
- Commits are descriptive
- PRs include relevant documentation

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an GitHub issue.
