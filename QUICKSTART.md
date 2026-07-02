# ⚡ Quick Start - Deploy to Cloudflare Pages in 5 Minutes

## Prerequisites
- Git installed
- GitHub/GitLab account
- Cloudflare account (free)

---

## Step 1: Test Locally (2 minutes)

```bash
# Navigate to project directory
cd d:\myPortfolio

# Install dependencies
npm install

# Build the project
npm run build
```

**Expected output:**
```
✓ Compiled successfully
✓ Collecting page data
✓ Generating static pages
✓ Finalizing page optimization

Route (app)                              Size     First Load JS
┌ ○ /                                    5 kB          120 kB
└ ○ /api                                 0 B               0 B

○  (Static)  prerendered as static content

Export successful. Files written to d:\myPortfolio\out
```

✅ If you see "Export successful", proceed to Step 2.

---

## Step 2: Push to Git (1 minute)

```bash
# Initialize Git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Ready for Cloudflare Pages"

# Set main branch
git branch -M main

# Add your remote repository
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git

# Push to remote
git push -u origin main
```

---

## Step 3: Deploy to Cloudflare (2 minutes)

### 3.1 Create Project
1. Go to **[Cloudflare Dashboard](https://dash.cloudflare.com/)**
2. Click **Pages** in the left sidebar
3. Click **Create a project**
4. Click **Connect to Git**

### 3.2 Connect Repository
1. Select your Git provider (GitHub/GitLab/Bitbucket)
2. Click **Authorize Cloudflare Pages**
3. Select your repository from the list
4. Click **Begin setup**

### 3.3 Configure Build
```
Project name:           pranav-portfolio (or your choice)
Production branch:      main
Framework preset:       Next.js
Build command:          npm run build
Build output directory: out
Root directory:         (leave empty)
Environment variables:  (none needed)
```

### 3.4 Deploy
1. Click **Save and Deploy**
2. Wait for build (2-5 minutes)
3. Click the deployment URL when ready
4. **🎉 Your portfolio is live!**

---

## Your Site URLs

After deployment, you'll get:
- **Production:** `https://pranav-portfolio.pages.dev`
- **Custom domain:** Add your own domain in settings (optional)

---

## Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)

# Production Build
npm run build           # Build static site to 'out/' directory

# Preview Production
npm start               # Serve 'out/' directory locally

# Linting
npm run lint            # Check code quality
```

---

## Troubleshooting

### "Build failed" on Cloudflare
**Check:** Build settings match exactly:
- Build command: `npm run build`
- Output directory: `out`
- Node version: 18 (auto-detected)

### "npm install failed"
**Solution:** Cloudflare uses npm. Ensure package.json is valid.

### "Page shows 404"
**Solution:** Verify `next.config.ts` has `output: "export"`

### "Styles not loading"
**Solution:** Clear browser cache or wait 5 minutes for CDN propagation

---

## Next Steps After Deployment

### Add Custom Domain
1. Go to your project in Cloudflare Pages
2. Click **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain name
5. Follow DNS setup instructions

### Enable Analytics (Optional)
1. Go to **Analytics** → **Web Analytics**
2. Add your site
3. Copy tracking code
4. Add to `src/app/layout.tsx`

### Set Up Automatic Deployments
Already enabled! Every push to `main` branch triggers a new deployment.

---

## Support

- 📖 **Full Documentation:** See `README.md`
- 🚀 **Deployment Guide:** See `CLOUDFLARE_DEPLOYMENT.md`
- ✅ **Checklist:** See `DEPLOYMENT_CHECKLIST.md`
- 📝 **Changes:** See `MIGRATION_NOTES.md`

- 💬 **Cloudflare Community:** https://community.cloudflare.com/
- 💬 **Cloudflare Discord:** https://discord.gg/cloudflaredev

---

## Success Indicators

✅ Local build completes without errors  
✅ Git push successful  
✅ Cloudflare build shows "Success"  
✅ Site loads on `.pages.dev` URL  
✅ All sections display correctly  
✅ Navigation works smoothly  
✅ Mobile responsive  

**If all checked: Congratulations! 🎉 Your portfolio is live!**

---

**Estimated Total Time:** 5 minutes  
**Difficulty Level:** Easy  
**Cost:** $0 (Free Tier)
