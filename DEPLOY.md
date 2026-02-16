# 🚀 Deployment Guide - AI Resume Builder

## Quick Deploy Options

### 1. **Vercel** (Recommended - Free & Fast)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repo at [vercel.com](https://vercel.com)

### 2. **Netlify** (Free)

```bash
# Build the project
npm run build

# Deploy the dist folder
# Option A: Drag & drop dist folder to netlify.com/drop
# Option B: Connect GitHub repo at netlify.com
```

Config file `netlify.toml` is already included!

### 3. **GitHub Pages** (Free)

1. Push code to GitHub
2. Go to Settings → Pages
3. Enable GitHub Actions
4. The workflow at `.github/workflows/deploy.yml` will auto-deploy

### 4. **Railway / Render** (Free tier available)

Connect your GitHub repo and it auto-deploys!

---

## Build Commands

```bash
# Install dependencies
npm install

# Development
npm run dev

# Production build
npm run build

# Preview production build locally
npm run preview
```

---

## Environment Variables (Optional)

Create a `.env` file for custom AI settings:

```env
# Local Ollama (default)
VITE_OLLAMA_API_URL=http://localhost:11434
VITE_OLLAMA_MODEL=llama2

# OpenAI (optional - only if you want cloud AI)
VITE_OPENAI_API_KEY=your-api-key
```

---

## Features Ready for Production

✅ **AI-Powered Resume Generation** - Works without any setup (fallback mode)  
✅ **5 Professional Templates** - Chronological, Functional, Combination, Targeted, LaTeX  
✅ **PDF Export** - Download resume as PDF  
✅ **Student-Friendly** - No work experience required  
✅ **Intelligent Skill Categorization** - Auto-organizes skills  
✅ **ATS-Optimized** - Passes applicant tracking systems  
✅ **Mobile Responsive** - Works on all devices  
✅ **SEO Optimized** - Meta tags included  
✅ **PWA Ready** - Can be installed as app

---

## Post-Deployment Checklist

1. [ ] Update `robots.txt` with your actual domain
2. [ ] Add Open Graph image (`/public/og-image.png`)
3. [ ] Add app icons (`/public/icon-192.png`, `/public/icon-512.png`)
4. [ ] Test PDF export on production
5. [ ] Test all templates
6. [ ] Share your link! 🎉

---

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** - Lightning fast builds
- **Tailwind CSS** - Modern styling
- **Framer Motion** - Smooth animations
- **Zustand** - State management
- **jsPDF** - PDF generation

---

Built with ❤️ and AI
