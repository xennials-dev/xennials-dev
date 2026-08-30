# Vercel Deployment & Architecture Rules

1. **Build Output**:
   - The project builds to `dist/` using `npm run build` (`vite build`).
   - All entrypoints (`index.html`, `blog.html`, `playground.html`, `tools.html`) must resolve properly in `vite.config.js`.

2. **Vercel Serverless Functions**:
   - Any serverless endpoint must be placed in `api/` (e.g. `api/ai-router.js`).
   - Serverless functions must return standard CORS and error status codes.

3. **Static Asset Caching & Security**:
   - Ensure `vercel.json` contains security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) and 1-year immutable caching for `/assets/*`.

4. **Deployment Command**:
   - Production deployment should be executed from the project root using `vercel --prod` or `npx vercel --prod`.
