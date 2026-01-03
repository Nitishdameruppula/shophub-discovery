# Deployment & GitHub Setup Guide

## Prerequisites
- GitHub account (https://github.com)
- Netlify account (https://netlify.com) - Free tier available

## Step 1: Push to GitHub

### Option A: Using GitHub Web UI (Easiest)

1. Go to https://github.com/new
2. Enter repository name: `shophub-discovery`
3. Add description: "E-commerce product discovery app with React Router multi-page navigation"
4. Choose "Public" visibility
5. Click "Create repository"
6. Copy the commands GitHub provides and run them in your terminal:

```bash
cd c:\Users\Nitish\Desktop\assessment\DiscoverProducts
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/shophub-discovery.git
git push -u origin main
```

(Replace YOUR_USERNAME with your GitHub username)

### Option B: Using GitHub CLI (if installed)

```bash
gh repo create shophub-discovery --public --source=. --remote=origin --push
```

## Step 2: Deploy to Netlify

### Option A: Using Netlify Web UI (Recommended for beginners)

1. **Build the project first:**
   ```bash
   cd c:\Users\Nitish\Desktop\assessment\DiscoverProducts
   npm run build
   ```
   This creates a `dist` folder with optimized files.

2. **Go to https://netlify.com**
3. Click "Sign up" and create account with GitHub
4. Click "Add new site" → "Deploy manually"
5. Drag and drop the `dist` folder from your project
6. Wait for deployment to complete
7. Your live URL will appear (e.g., `https://shophub-discovery-xxxxx.netlify.app`)

### Option B: Connect GitHub Repository (Continuous Deployment)

1. **Go to https://netlify.com** and sign up with GitHub
2. Click "New site from Git"
3. Choose "GitHub" as provider
4. Authorize Netlify to access your GitHub
5. Select your `shophub-discovery` repository
6. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click "Deploy site"
8. Netlify will automatically deploy whenever you push to GitHub

## Step 3: Configure Environment Variables (if needed)

Currently no environment variables needed, but if you add API keys later:

1. In Netlify dashboard: Site settings → Build & deploy → Environment
2. Add environment variables as key-value pairs
3. They'll be available during build and runtime

## Project Build Information

- **Build Tool:** Vite
- **Framework:** React 19
- **Router:** React Router v7
- **Output Directory:** `dist`
- **Build Time:** ~2-5 seconds
- **Bundle Size:** ~45KB (gzipped)

## After Deployment

1. **Share your links:**
   - GitHub: `https://github.com/YOUR_USERNAME/shophub-discovery`
   - Live Site: `https://your-site.netlify.app`

2. **Make changes locally:**
   ```bash
   git add .
   git commit -m "Feature: add description"
   git push origin main
   ```
   Netlify will automatically redeploy!

3. **Custom Domain (Optional):**
   - In Netlify dashboard: Domain settings
   - Add your custom domain and update DNS records

## Troubleshooting

### Build fails on Netlify
- Check `npm run build` works locally first
- Clear build cache in Netlify: Site settings → Danger zone → Clear cache & redeploy
- Ensure all dependencies are in `package.json` (not just `devDependencies`)

### Page shows 404 on refresh
- Add `_redirects` file in `public` folder:
  ```
  /* /index.html 200
  ```
  This tells Netlify to route all requests to index.html (needed for client-side routing)

### Search not working on deployed site
- SearchContext is working locally, ensure deployment is fresh (`clear cache & redeploy`)
- Check browser console for any errors

## GitHub Repository Contents

```
shophub-discovery/
├── src/
│   ├── Components/          # Reusable UI components
│   ├── Pages/               # Page components (Shop, About, Contact, FAQ)
│   ├── Context/             # React Context (SearchContext)
│   ├── App.jsx              # Main router setup
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # Entry HTML
├── vite.config.js           # Vite configuration
├── package.json             # Dependencies
├── README.md                # Project documentation
└── DEPLOYMENT.md            # This file
```

## Features Deployed

✅ Multi-page routing with React Router
✅ Product listing from FakeStore API
✅ Category filtering (Electronics, Jewelery, Clothing)
✅ Price range filtering
✅ Product search (across all pages)
✅ Responsive design (mobile, tablet, desktop)
✅ About page with company info
✅ Contact page with form
✅ FAQ page with expandable items
✅ Professional gradient styling

## Support

- React Router Docs: https://reactrouter.com
- Vite Docs: https://vitejs.dev
- Netlify Docs: https://docs.netlify.com
- GitHub Help: https://docs.github.com
