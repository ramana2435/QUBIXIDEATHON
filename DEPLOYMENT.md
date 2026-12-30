# Deployment Guide

## Vercel Deployment (Recommended)

This project is optimized for Vercel static deployment.

### Quick Deploy

1. **Push to GitHub/GitLab**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: QUBIX Ideathon website"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"

### Configuration

The `vercel.json` file includes:

- **SPA Routing**: All routes fallback to `index.html`
- **Cache Headers**: 1-year immutable cache for `/assets/*` and `/media/*`
- **Security Headers**: 
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`

### Environment Variables

No environment variables are needed for this static site.

### Custom Domain

After deployment, add your custom domain in Vercel dashboard:
1. Go to your project settings
2. Navigate to "Domains"
3. Add your domain and configure DNS

## Alternative Hosting

### Netlify

```bash
# Build command
npm run build

# Publish directory
dist
```

Add `_redirects` file for SPA routing:
```
/*  /index.html  200
```

### GitHub Pages

```bash
npm run build
# Deploy the dist/ folder to gh-pages branch
```

Update `vite.config.ts`:
```ts
export default defineConfig({
  base: '/your-repo-name/',
  // ... rest of config
})
```

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the `dist/` folder to any static hosting service

3. Configure your server for SPA routing (all routes → `index.html`)

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Check mobile responsiveness
- [ ] Test SPA navigation (no 404s on refresh)
- [ ] Confirm images show placeholders when missing
- [ ] Validate performance (Lighthouse score)
- [ ] Test accessibility (keyboard navigation, screen readers)
- [ ] Check cache headers in browser DevTools

## Performance Optimization

The site is already optimized for performance:
- Tailwind CSS purges unused styles
- Vite code-splits automatically
- Images use lazy loading
- CSS animations only (no JS animation libraries)
- Assets are cached with immutable headers

Expected Lighthouse scores:
- Performance: 95+
- Accessibility: 90+
- Best Practices: 95+
- SEO: 90+

## Troubleshooting

### Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### Images don't load
- Verify files are in `public/media/` subdirectories
- Check file names match paths in `src/data/*.ts`
- Placeholders should render if files are missing

### Routes return 404
- Ensure SPA fallback is configured (`vercel.json` or hosting provider)
- All routes should serve `index.html`

### Slow build times
- Vite 5 is fast — builds typically complete in <10 seconds
- If slow, check for large media files in `public/`

## Monitoring

After deployment, monitor:
- **Analytics**: Add your preferred analytics (Google Analytics, Plausible, etc.)
- **Error Tracking**: Consider Sentry for production error monitoring
- **Performance**: Use Vercel Analytics or similar
