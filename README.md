# Quiero Bailar Sola - Marketing Website

A minimalistic, bold, high-performance marketing website for Quiero Bailar Sola dance company. Built with Astro and Tailwind CSS.

## 🎨 Design System

- **Brand Colors**: 
  - Orange: `#FF6F00`
  - Pink: `#FB168D`
- **Typography**: 
  - Headings: Clash Display (Semibold/Regular)
  - Body: Inter (highly readable)
- **Style**: Minimal, bold, dark, premium with lots of dark space

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install
```

### Run Locally

```bash
# Start development server
npm run dev

# The site will be available at http://localhost:4321
```

### Build for Production

```bash
# Build static site
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
/
├── public/              # Static assets (images, videos, etc.)
│   ├── hero.mp4        # Hero video banner (required)
│   ├── hero-poster.jpg # Video poster fallback (required)
│   ├── impressions/    # Gallery images for reviews page (optional)
│   └── favicon.svg     # Site favicon
├── src/
│   ├── components/     # Reusable components
│   │   ├── Header.astro
│   │   └── Footer.astro
│   ├── layouts/        # Page layouts
│   │   └── Layout.astro
│   ├── pages/          # Site pages (file-based routing)
│   │   ├── index.astro      # Home
│   │   ├── about.astro
│   │   ├── programs.astro
│   │   ├── selling.astro
│   │   ├── schedule.astro
│   │   ├── reviews.astro    # NEW: Impressions & Reviews
│   │   ├── contact.astro
│   │   └── faq.astro
│   └── styles/
│       └── global.css   # Global styles & Tailwind imports
├── astro.config.mjs    # Astro configuration
├── tailwind.config.mjs # Tailwind configuration
└── package.json
```

## 📦 Required Assets

### Video Hero Banner

- **Location**: `/public/hero.mp4`
- **Format**: MP4 (H.264 recommended)
- **Specs**: 
  - Resolution: 1920x1080 or higher
  - Duration: 10-30 seconds (will loop)
  - File size: Keep under 5MB for performance
  - Content: High-energy dance footage

- **Poster Image**: `/public/hero-poster.jpg`
  - Same aspect ratio as video
  - Used as fallback if video doesn't load

### Reviews Page Gallery (Optional)

- **Location**: `/public/impressions/`
- **Files**: `1.jpg`, `2.jpg`, `3.jpg`, etc.
- **Format**: JPG or WebP
- **Specs**: Square or landscape, optimized for web

### Favicon

- **Location**: `/public/favicon.svg`
- Create a simple SVG favicon with your brand colors

## 🎯 Pages & Routes

1. **Home** (`/`) - Hero video, featured impressions, CTAs
2. **About** (`/about`) - Brand story and values
3. **Programs** (`/programs`) - Program offerings overview
4. **Selling** (`/selling`) - Payment buttons/links (Option A - no backend)
5. **Schedule** (`/schedule`) - Class schedule and calendar placeholder
6. **Reviews** (`/reviews`) - Impressions & reviews grid + gallery
7. **Contact** (`/contact`) - Contact form and information
8. **FAQ** (`/faq`) - Frequently asked questions

## 🌐 Deployment

### Cloudflare Pages (Recommended)

1. **Via Git**:
   - Push your code to GitHub/GitLab/Bitbucket
   - Connect repository to Cloudflare Pages
   - Build command: `npm run build`
   - Build output: `dist`

2. **Via Wrangler CLI**:
   ```bash
   npm install -g wrangler
   npm run build
   wrangler pages publish dist
   ```

### Netlify

1. Push to Git repository
2. Connect to Netlify
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Vercel

1. Push to Git repository
2. Import project on Vercel
3. Framework preset: Astro
4. Build command: `npm run build`
5. Output directory: `dist`

## ⚙️ Configuration

### Payment Links

Update payment URLs in `/src/pages/selling.astro`:

```astro
<a href="https://pay.example.com/6week-course" ...>
  // Replace with actual Stripe payment links
</a>
```

### Contact Information

Update contact details in:
- `/src/pages/contact.astro` (email, social links)
- `/src/components/Footer.astro` (social links)

### Content

All content is placeholder and should be replaced with actual copy. Search for "placeholder" comments in the code.

## 🔧 Customization

### Colors

Edit `tailwind.config.mjs`:

```js
colors: {
  brand: {
    orange: '#FF6F00',
    pink: '#FB168D',
  },
}
```

### Fonts

Edit `src/styles/global.css` to change font imports or use different typefaces.

### Styling Components

- Button styles are in `src/styles/global.css` (`.btn-primary`, `.btn-secondary`, `.btn-ghost`)
- Customize spacing, typography, and layout classes as needed

## 📝 Notes

- **No Backend**: This is a static site. Forms (contact page) are front-end only.
- **No Payment Integration**: Payment buttons link to external URLs (Stripe, etc.)
- **Performance**: Videos should be optimized. Consider using WebM format for better compression.
- **Accessibility**: Focus states, ARIA labels, and semantic HTML are included.

## 📄 License

All rights reserved. © 2024 Quiero Bailar Sola
