# ✅ Cloudflare Pages Deployment Checklist

## Pre-Deployment Verification

### 1. Configuration Files ✅
- [x] `next.config.ts` - Set to `output: "export"`
- [x] `package.json` - Build script simplified
- [x] `tailwind.config.ts` - Content paths include `src/`
- [x] `tsconfig.json` - Strict mode enabled
- [x] `.gitignore` - Updated for Cloudflare
- [x] `.nvmrc` - Node.js version specified (18)

### 2. Build Settings ✅
- [x] Build command: `npm run build`
- [x] Output directory: `out`
- [x] Package manager: npm (not Bun)
- [x] Static export enabled
- [x] Image optimization disabled

### 3. Dependencies ✅
- [x] Removed Prisma packages
- [x] Removed database-specific code
- [x] All UI dependencies intact
- [x] No Node.js-only packages

### 4. Static Assets ✅
- [x] All images in `public/` directory
- [x] `_headers` file created for security
- [x] `robots.txt` present
- [x] Logo and icons available

### 5. Code Quality ✅
- [x] No TypeScript errors
- [x] ESLint configuration valid
- [x] No hardcoded absolute paths
- [x] No server-side rendering code
- [x] No dynamic routes requiring server

### 6. Environment Variables ✅
- [x] `.env.example` created
- [x] No sensitive data in repository
- [x] Database URL removed/commented

### 7. Documentation ✅
- [x] README.md created
- [x] CLOUDFLARE_DEPLOYMENT.md created
- [x] MIGRATION_NOTES.md created
- [x] This checklist created

---

## Deployment Steps

### Local Testing

```bash
# 1. Clean install
npm install

# 2. Build the project
npm run build

# 3. Check for errors
# Build should complete successfully with "Export successful"

# 4. Preview locally
npm start
```

**Expected Output:**
```
Route (app)                              Size     First Load JS
┌ ○ /                                    5.2 kB          120 kB
└ ○ /api                                 0 B               0 B
+ First Load JS shared by all            115 kB
  ├ chunks/xyz.js                        100 kB
  └ other chunks...

○  (Static)  prerendered as static content

Export successful. Files written to /out
```

### Git Repository Setup

```bash
# Initialize repository (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Ready for Cloudflare Pages deployment"

# Create main branch
git branch -M main

# Add remote repository
git remote add origin <your-repository-url>

# Push to remote
git push -u origin main
```

### Cloudflare Pages Configuration

1. **Go to Cloudflare Dashboard**
   - URL: https://dash.cloudflare.com/
   - Navigate to: **Pages** → **Create a project**

2. **Connect Git Repository**
   - Select your Git provider (GitHub/GitLab/Bitbucket)
   - Authorize Cloudflare access
   - Select your repository

3. **Configure Build Settings**
   ```
   Project name: pranav-portfolio (or your choice)
   Production branch: main
   Framework preset: Next.js
   Build command: npm run build
   Build output directory: out
   Root directory: (leave empty)
   Environment variables: (none required)
   ```

4. **Advanced Settings**
   ```
   Node version: 18
   Install command: npm install (default)
   ```

5. **Deploy**
   - Click **Save and Deploy**
   - Wait for build to complete (2-5 minutes)
   - Your site will be live!

---

## Post-Deployment Verification

### 1. Build Success ✅
- [ ] Build completed without errors
- [ ] Deployment shows "Success" status
- [ ] No warnings about missing files

### 2. Site Accessibility ✅
- [ ] Homepage loads correctly
- [ ] All sections visible (Hero, About, Skills, etc.)
- [ ] Navigation works smoothly
- [ ] Mobile menu functions properly

### 3. Visual Check ✅
- [ ] Styles applied correctly
- [ ] Dark mode theme working
- [ ] Colors and gradients display properly
- [ ] Fonts loaded (Geist Sans & Mono)
- [ ] Icons render correctly (Lucide React)

### 4. Functionality ✅
- [ ] Smooth scrolling between sections
- [ ] Hover effects work
- [ ] Animations play correctly (Framer Motion)
- [ ] External links open correctly
- [ ] Contact section displays properly

### 5. Performance ✅
- [ ] Page loads quickly (<2 seconds)
- [ ] No console errors in browser
- [ ] Images load properly
- [ ] No hydration errors
- [ ] Lighthouse score >90

### 6. SEO & Meta ✅
- [ ] Title tag correct
- [ ] Meta description present
- [ ] Open Graph tags working
- [ ] Favicon displays
- [ ] robots.txt accessible

---

## Troubleshooting Common Issues

### Build Fails

**Error:** `npm ERR! missing script: build`
**Solution:** Verify `package.json` has `"build": "next build"` in scripts

**Error:** `Module not found`
**Solution:** Run `npm install` and verify all imports

**Error:** `TypeScript errors`
**Solution:** Check `tsconfig.json` and fix any type errors

### Site Shows 404

**Error:** Refreshing page shows 404
**Solution:** Verify `next.config.ts` has `output: "export"`

**Error:** API routes not working
**Solution:** Use Cloudflare Pages Functions (requires `/functions` directory)

### Styles Not Loading

**Error:** No CSS applied
**Solution:** Check `tailwind.config.ts` content paths include `src/`

**Error:** CSS missing on production
**Solution:** Clear `.next` cache and rebuild

### Images Not Displaying

**Error:** Images return 404
**Solution:** Ensure images are in `public/` and paths start with `/`

**Error:** Image optimization error
**Solution:** Verify `images.unoptimized: true` in `next.config.ts`

---

## Custom Domain Setup (Optional)

### Add Custom Domain

1. **In Cloudflare Pages**
   - Go to your project
   - Click **Custom domains**
   - Click **Set up a custom domain**

2. **Enter Your Domain**
   - Type: `yourdomain.com`
   - Click **Continue**

3. **Configure DNS**
   - Cloudflare will provide DNS records
   - Add CNAME record pointing to your `.pages.dev` URL
   - Wait for DNS propagation (5-30 minutes)

4. **Enable HTTPS**
   - Automatic with Cloudflare
   - Free SSL certificate
   - Force HTTPS redirect (recommended)

---

## Performance Optimization Tips

### Already Implemented ✅
- Static site generation
- Code splitting
- CSS purging (Tailwind)
- Font optimization (next/font)
- Security headers (`_headers` file)

### Optional Enhancements
- Enable Cloudflare CDN caching
- Use Cloudflare Images (if needed)
- Enable Brotli compression
- Add Cloudflare Analytics
- Configure Web Analytics

---

## Monitoring & Analytics

### Cloudflare Web Analytics (Recommended)
1. Go to **Analytics** → **Web Analytics**
2. Add your site
3. Copy the beacon script
4. Add to `layout.tsx` (optional)

### Google Analytics (Optional)
1. Create GA4 property
2. Add tracking code to `layout.tsx`
3. Configure in `next.config.ts` if needed

---

## Maintenance

### Updating Content
1. Edit files in `src/lib/portfolio-data.ts`
2. Commit and push changes
3. Cloudflare auto-deploys on push

### Updating Dependencies
```bash
# Check for updates
npm outdated

# Update packages
npm update

# Test build
npm run build

# Deploy
git commit -am "Update dependencies"
git push
```

### Rollback Deployment
1. Go to Cloudflare Pages
2. Click **Deployments**
3. Find working deployment
4. Click **...** → **Rollback to this deployment**

---

## Support Resources

- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **Next.js Static Export:** https://nextjs.org/docs/app/building-your-application/deploying/static-exports
- **Cloudflare Community:** https://community.cloudflare.com/
- **Cloudflare Discord:** https://discord.gg/cloudflaredev

---

## Final Checklist Before Going Live

- [ ] All tests passed locally
- [ ] Git repository pushed
- [ ] Cloudflare Pages connected
- [ ] Build successful
- [ ] Site accessible via `.pages.dev` URL
- [ ] All pages load correctly
- [ ] No console errors
- [ ] Mobile responsive check
- [ ] Custom domain configured (if applicable)
- [ ] Analytics set up (optional)
- [ ] Documentation reviewed

---

**Status:** ✅ READY FOR DEPLOYMENT

**Last Updated:** Based on Cloudflare Pages optimization
**Framework:** Next.js 16.1.1 (Static Export)
**Platform:** Cloudflare Pages
**Node Version:** 18+
