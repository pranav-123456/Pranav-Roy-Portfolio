# 🚀 Pranav Roy - AI & ML Engineer Portfolio

A modern, performance-optimized portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4. Designed for seamless deployment on **Cloudflare Pages**.

![Portfolio Preview](./preview-hero.png)

## ✨ Features

- 🎨 **Modern UI/UX** - Built with ShadCN UI components and Tailwind CSS v4
- ⚡ **Lightning Fast** - Static site generation optimized for Cloudflare CDN
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- 🎭 **Smooth Animations** - Framer Motion for delightful interactions
- 🌙 **Dark Mode Ready** - Elegant dark theme built-in
- ♿ **Accessible** - WCAG compliant components
- 🔍 **SEO Optimized** - Meta tags, Open Graph, and structured data
- 🚀 **Production Ready** - Optimized build for Cloudflare Pages

## 🛠️ Tech Stack

### Core
- **Framework:** [Next.js 16.1.1](https://nextjs.org/) (App Router, Static Export)
- **React:** [v19.0.0](https://react.dev/)
- **TypeScript:** [v5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)

### UI Components
- **Component Library:** [ShadCN UI](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)

### Developer Experience
- **Linting:** ESLint with Next.js config
- **Package Manager:** npm (Cloudflare Pages compatible)
- **Build Tool:** Next.js built-in bundler

## 📦 Project Structure

```
myPortfolio/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes (Cloudflare Pages Functions)
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/
│   │   ├── portfolio/         # Portfolio-specific components
│   │   │   ├── navbar.tsx
│   │   │   ├── hero.tsx
│   │   │   ├── about.tsx
│   │   │   ├── skills.tsx
│   │   │   ├── experience.tsx
│   │   │   ├── projects.tsx
│   │   │   ├── education.tsx
│   │   │   ├── achievements.tsx
│   │   │   ├── contact.tsx
│   │   │   └── footer.tsx
│   │   └── ui/                # Reusable UI components
│   ├── lib/
│   │   ├── portfolio-data.ts  # Centralized content data
│   │   └── utils.ts           # Utility functions
│   └── hooks/                 # Custom React hooks
├── public/                    # Static assets
│   ├── _headers              # Cloudflare Pages headers
│   ├── logo.svg
│   └── robots.txt
├── .nvmrc                     # Node.js version
├── next.config.ts             # Next.js configuration
├── tailwind.config.ts         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## 🚀 Quick Start

### Prerequisites

- **Node.js:** v18 or higher
- **npm:** v9 or higher

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd myPortfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📜 Available Scripts

```bash
# Development server
npm run dev          # Start dev server on port 3000

# Production build
npm run build        # Build static site to 'out/' directory

# Preview production build
npm start            # Serve the 'out/' directory locally

# Linting
npm run lint         # Run ESLint
```

## 🌐 Deploy to Cloudflare Pages

### Method 1: Git Integration (Recommended)

1. **Push to Git repository:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Cloudflare Pages:**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to **Pages** → **Create a project**
   - Connect your Git repository
   - Configure build settings:
     - **Framework preset:** Next.js
     - **Build command:** `npm run build`
     - **Build output directory:** `out`
     - **Node version:** 18

3. **Deploy:**
   - Click **Save and Deploy**
   - Your site will be live in minutes!

### Method 2: Direct Upload via Wrangler CLI

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build the project
npm run build

# Deploy
wrangler pages deploy out --project-name=pranav-portfolio
```

### Build Settings for Cloudflare Pages

| Setting | Value |
|---------|-------|
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Root directory** | (leave empty) |
| **Node version** | `18` |

## 🎨 Customization

### Update Portfolio Content

Edit `src/lib/portfolio-data.ts` to customize:
- Personal information (name, email, location)
- Skills and technologies
- Work experience
- Projects and achievements
- Education history

```typescript
// Example: Update profile information
export const profile = {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  // ... more fields
};
```

### Modify Styling

1. **Colors:** Edit color variables in `src/app/globals.css`
2. **Components:** Modify files in `src/components/portfolio/`
3. **Tailwind Config:** Customize `tailwind.config.ts`

### Add New Sections

1. Create a new component in `src/components/portfolio/`
2. Import and add it to `src/app/page.tsx`
3. Update the navigation in `src/components/portfolio/navbar.tsx`

## 🔧 Configuration Files

### `next.config.ts`
- Configured for **static export** mode
- Image optimization disabled (required for static sites)
- Production-ready settings

### `tailwind.config.ts`
- Content paths correctly set for `src/` directory
- Custom color scheme with CSS variables
- Dark mode support

### `tsconfig.json`
- Strict type checking enabled
- Path aliases configured (`@/*` → `src/*`)
- Next.js plugin integrated

## 📊 Performance

- ✅ **Static Site Generation** - Pre-rendered HTML
- ✅ **Code Splitting** - Automatic by Next.js
- ✅ **CSS Optimization** - Tailwind CSS purging
- ✅ **Font Optimization** - Google Fonts with `next/font`
- ✅ **Image Optimization** - Sharp for build-time optimization
- ✅ **Caching Headers** - Configured in `public/_headers`

## 🔒 Security Headers

Configured in `public/_headers`:
- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `X-XSS-Protection: 1; mode=block`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy` (camera, microphone, geolocation disabled)

## 🐛 Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules .next out
npm install
npm run build
```

### Styles Not Loading

- Check that all components are in the `src/` directory
- Verify Tailwind content paths in `tailwind.config.ts`
- Clear `.next` cache and rebuild

### Images Not Loading

- Ensure images are in `public/` directory
- Use paths starting with `/` (e.g., `/logo.svg`)
- Check that `images.unoptimized: true` is set in `next.config.ts`

## 📚 Documentation

- **Deployment Guide:** [CLOUDFLARE_DEPLOYMENT.md](./CLOUDFLARE_DEPLOYMENT.md)
- **Migration Notes:** [MIGRATION_NOTES.md](./MIGRATION_NOTES.md)
- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS Docs:** https://tailwindcss.com/docs

## 🤝 Contributing

This is a personal portfolio project, but feel free to:
- Report bugs
- Suggest improvements
- Use as a template for your own portfolio

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Pranav Roy**
- Email: thisispranavroy@gmail.com
- LinkedIn: [linkedin.com/in/roypranav](https://linkedin.com/in/roypranav)
- GitHub: [github.com/Code-with-pranav](https://github.com/Code-with-pranav)

## 🙏 Acknowledgments

- [ShadCN UI](https://ui.shadcn.com/) for beautiful components
- [Cloudflare Pages](https://pages.cloudflare.com/) for hosting
- [Vercel](https://vercel.com/) for Next.js
- [Tailwind Labs](https://tailwindlabs.com/) for Tailwind CSS

---

**Built with ❤️ using Next.js and deployed on Cloudflare Pages**
