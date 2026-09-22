# Xennials — AI Automation Agency

Xennials is a modern React web application for an AI Automation Agency. It features dark/light theme switching, responsive design, scroll animations, multi-agent solution showcases, interactive ROI estimator, client testimonials carousel, searchable FAQ knowledge base, and booking form.

## Tech Stack
- **Framework**: React 18 & React Router DOM v6
- **Styling**: Vanilla CSS Modules & CSS Custom Variables (`variables.css` & `global.css`)
- **Typography & Icons**: Google Fonts (JetBrains Mono & Inter), FontAwesome 6.5
- **State Management**: ThemeContext with `localStorage` persistence

## Project Structure
```
xennials/
├── public/
│   └── index.html
├── src/
│   ├── index.js
│   ├── App.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── Footer/
│   │   ├── ScrollAnimation/
│   │   ├── Counter/
│   │   ├── Carousel/
│   │   ├── Accordion/
│   │   ├── Newsletter/
│   │   ├── PricingTable/
│   │   ├── StickyCTA/
│   │   ├── SectionHeader/
│   │   └── StatsSection/
│   ├── pages/
│   │   ├── Home/
│   │   ├── About/
│   │   ├── Services/
│   │   ├── Pricing/
│   │   ├── FAQ/
│   │   └── Contact/
│   └── styles/
│       ├── variables.css
│       └── global.css
├── package.json
└── README.md
```

## Quick Start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start local development server:
   ```bash
   npm start
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Deployment Guides
- **Vercel Serverless Release**: See [`VERCEL_DEPLOYMENT_GUIDE.md`](./VERCEL_DEPLOYMENT_GUIDE.md)
- **Hostinger KVM VPS & SSH Deploy Keys**: See [`HOSTINGER_VPS_DEPLOYMENT_GUIDE.md`](./HOSTINGER_VPS_DEPLOYMENT_GUIDE.md)

