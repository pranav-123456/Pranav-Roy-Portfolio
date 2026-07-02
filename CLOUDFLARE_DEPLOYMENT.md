# Cloudflare Pages Deployment Guide

This portfolio is optimized for deployment on **Cloudflare Pages**.

## 🚀 Quick Deploy

### Option 1: Connect Git Repository (Recommended)

1. Push your code to GitHub, GitLab, or Bitbucket:
   ```bash
   git init
   git add .
   git commit -m "Ready for Cloudflare Pages"
   git branch -M main
   git remote add origin <your-repository-url>
   git push -u origin main
   ```

2. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Pages** → **Create a project**

3. Connect your Git repository

4. Configure build settings:
   - **Framework preset:** Next.js
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Root directory:** (leave empty)
   - **Node version:** 18 or higher

5. Click **Save and Deploy**

### Option 2: Direct Upload via Wrangler CLI

```bash
# Install Wrangler
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Build the project
npm install
npm run build

# Deploy
wrangler pages deploy out --project-name=my-portfolio
```

## 📋 Build Configuration

The project is configured with:

- **Output mode:** Static Export (`output: "export"`)
- **Build output:** `out/` directory
- **Image optimization:** Disabled (required for static export)
- **Package manager:** npm (Cloudflare Pages default)

## 🔧 Environment Variables

Currently, this portfolio doesn't require environment variables for deployment. If you add any in the future:

1. Copy `.env.example` to `.env.local` for local development
2. Add them in Cloudflare Dashboard → Your Project → **Settings** → **Environment variables**

## ⚠️ Important Notes

### Database Functionality

The original project included Prisma with SQLite, which **does not work** on Cloudflare Pages (stateless environment). The database has been disabled.

**If you need database functionality:**

- Use **Cloudflare D1** (serverless SQL database)
- Use **Cloudflare KV** (key-value storage)
- Use external cloud databases (Supabase, PlanetScale, Neon, etc.)
- Deploy to Cloudflare Workers with Pages Functions

### API Routes

~~The current API route at `/api/route.ts` will work with Cloudflare Pages Functions.~~ 

**Note:** The sample API route has been removed as it's not needed for this static portfolio.

If you need to add API functionality in the future, you can use **Cloudflare Pages Functions**:

**Limitations:**
- No Node.js built-in modules (use web-standard APIs)
- No filesystem access
- Execution time limits apply

## 🧪 Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm start
```

## ✅ Pre-Deployment Checklist

- ✅ Build command updated to `npm run build`
- ✅ Output directory set to `out`
- ✅ Static export mode enabled
- ✅ Image optimization disabled
- ✅ Tailwind content paths fixed
- ✅ Database dependencies removed/disabled
- ✅ No server-side rendering (SSR)
- ✅ No dynamic routes requiring server
- ✅ No API routes requiring Node.js runtime

## 🎯 Performance Optimizations Applied

- ✅ Code splitting enabled by default
- ✅ CSS minification
- ✅ JavaScript minification
- ✅ Tailwind CSS purging
- ✅ Font optimization (Google Fonts)
- ✅ React 19 with latest optimizations

## 📚 Resources

- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Next.js Static Export](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [Cloudflare Pages Functions](https://developers.cloudflare.com/pages/functions/)
- [Cloudflare D1 Database](https://developers.cloudflare.com/d1/)

## 🐛 Troubleshooting

### Build fails with "Module not found"
- Run `npm install` to ensure all dependencies are installed
- Check that all imports use correct paths

### Images not loading
- Ensure images are in the `public/` directory
- Use relative paths: `/image.png` not `./image.png`

### CSS not applying
- Clear `.next` cache: remove `.next` folder and rebuild
- Check Tailwind content paths in `tailwind.config.ts`

### "This page is not working" error
- Ensure you're not using server-side features (SSR, ISR)
- Check that all pages are static
- Verify no dynamic routes require server rendering

## 💬 Support

For issues specific to Cloudflare Pages, visit:
- [Cloudflare Community](https://community.cloudflare.com/)
- [Cloudflare Discord](https://discord.gg/cloudflaredev)
