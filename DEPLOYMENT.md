# Deployment & Hosting Guide

## 🚀 Quick Deployment Options

### Option 1: Deploy to Netlify (Recommended)

#### Method A: Using Netlify CLI
```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

#### Method B: Connect GitHub Repository
1. Build locally: `npm run build`
2. Push to GitHub
3. Go to [Netlify](https://netlify.com)
4. Click "New site from Git"
5. Connect your GitHub repository
6. Set build command: `npm run build`
7. Set publish directory: `dist`
8. Deploy!

---

### Option 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Or connect via GitHub:
1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Vercel auto-detects Vite setup
5. Deploy with one click!

---

### Option 3: Deploy to GitHub Pages

```bash
# Update vite.config.js
# Change base: '/DiscoverProducts/' (if deploying to github.com/username/DiscoverProducts)

# Build
npm run build

# Deploy the dist folder to gh-pages branch
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run deploy
```

---

### Option 4: Traditional Hosting (cpanel, etc.)

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the `dist` folder contents to your hosting:
   - Via FTP/SFTP
   - Via cPanel File Manager
   - Via SSH

3. Set document root to the `dist` folder

4. Ensure `.htaccess` is configured for SPA routing (if needed):
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

---

## 📋 Pre-Deployment Checklist

- [ ] Run `npm run build` successfully
- [ ] Test production build locally: `npm run preview`
- [ ] All links working properly
- [ ] Images loading correctly
- [ ] Search functionality working
- [ ] Filters working as expected
- [ ] Responsive on mobile/tablet
- [ ] SEO meta tags present
- [ ] No console errors
- [ ] API calls successful
- [ ] Environment variables set (if any)

---

## 🔒 Environment Variables (If Needed)

Create `.env` file in project root:
```
VITE_API_URL=https://fakestoreapi.com/products
VITE_APP_NAME=Discover Products
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL
```

---

## 📊 Performance Optimization

### Before Deployment:
1. Run build analysis
2. Check bundle size: `npm run build` will show file sizes
3. Optimize images (already done in code)
4. Minify CSS/JS (Vite does this automatically)

### After Deployment:
1. Check Google PageSpeed Insights
2. Monitor Core Web Vitals
3. Set up analytics

---

## 🔄 Continuous Integration/Deployment (CI/CD)

### GitHub Actions Example (.github/workflows/deploy.yml)

```yaml
name: Deploy to Netlify

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x]
    
    steps:
    - uses: actions/checkout@v2
    - uses: actions/setup-node@v2
      with:
        node-version: ${{ matrix.node-version }}
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Deploy to Netlify
      uses: netlify/actions/cli@master
      with:
        args: deploy --prod --dir=dist
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## 📱 Custom Domain Setup

1. Register domain (GoDaddy, Namecheap, etc.)
2. Update DNS records to point to hosting provider:
   - **For Netlify:** Add CNAME record
   - **For Vercel:** Add CNAME record
   - **For cPanel:** Update nameservers

3. Configure SSL certificate (automatic with Netlify/Vercel)

---

## 🐛 Post-Deployment Troubleshooting

### Routes Not Working (SPA Routing)
- Ensure `.htaccess` is configured properly
- Check that server redirects to `index.html`

### Assets Not Loading
- Check base path in `vite.config.js`
- Verify file paths are correct

### CORS Issues
- Check API endpoint accessibility
- FakeStore API has CORS enabled, so should work fine

### Performance Issues
- Check Network tab in DevTools
- Optimize images if needed
- Consider caching strategies

---

## 📊 Monitoring & Analytics

### Add Google Analytics:
```javascript
// In index.html or main.jsx
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Monitor Performance:
- Netlify Analytics
- Vercel Analytics
- Google Analytics
- Sentry for error tracking

---

## 💰 Cost Estimates

| Platform | Tier | Cost |
|----------|------|------|
| Netlify | Free | $0/month |
| Vercel | Free | $0/month |
| GitHub Pages | Free | $0/month |
| Shared Hosting | Standard | $5-15/month |
| VPS | Basic | $5-30/month |

---

## 🎓 Resources

- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Netlify Deploy](https://docs.netlify.com/)
- [Vercel Deployment](https://vercel.com/docs)
- [GitHub Pages](https://pages.github.com/)

---

**Your application is production-ready! Choose your preferred hosting and deploy with confidence.** 🚀
