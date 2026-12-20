# ApplyPilot AI – Your Winter Career Companion
*Make Your Winter Break Count. Let AI Pilot Your Career.*

A React + Vite + TypeScript + Tailwind frontend for students and freshers: resume upload & parsing, job discovery, match reports, tailored resumes, cover letters, an application tracker and a 7/21-day Winter Career Challenge.

> **Honesty note:** all job listings, companies and links are **fictional demo data**. The "AI" (matching, tailoring, cover letters) is a **mock, rule/template-based provider**, not a live model. Resume text extraction runs **locally in your browser**. Sign-in is simulated and stores no password. Data is kept in `localStorage`.

## Run locally (macOS)
1. Install Node.js 20+ from https://nodejs.org (LTS). Check: `node -v`
2. Open the folder in VS Code, then open its terminal (Terminal → New Terminal).
3. `npm install`
4. `npm run dev` and open the printed link (usually http://localhost:5173)
5. Click **"Continue with demo account"** to see sample data.

Production check: `npm run build` (output in `dist/`), `npm run preview`.

## Project layout
- `src/pages/` one file per screen · `src/components/` layout and UI pieces
- `src/store.tsx` app state saved to localStorage
- `src/services/` **swap points for AWS**: `resumeService`, `jobService`, `matchingService`, `aiService`, `applicationService`
- `src/data/demo.ts` all sample data (clearly labelled)

## Put it on GitHub
1. Create an empty repo at https://github.com/new (no README).
2. In the project terminal:
```
git init
git add .
git commit -m "ApplyPilot AI frontend"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/applypilot-ai.git
git push -u origin main
```
`node_modules`, `dist` and `.env` files are already ignored.

## Deploy on AWS Amplify (beginner steps)
1. Sign in to the AWS Console, switch region to **Asia Pacific (Mumbai) ap-south-1**, search **AWS Amplify**.
2. **Create new app → Host web app → GitHub**, authorise, pick your repo and the `main` branch.
3. Amplify detects `amplify.yml` (build: `npm ci` then `npm run build`, output `dist`). Click **Next → Save and deploy**.
4. **Fix page refresh / deep links (important for React Router):** Amplify → your app → **Hosting → Rewrites and redirects → Manage redirects → Open text editor**, paste the contents of `public/amplify-spa-rewrite.json`, Save.
5. Open the `https://main.xxxx.amplifyapp.com` link. Every git push redeploys automatically.
6. Watch costs: Billing → **Budgets** → create a small monthly budget alert.

## Connecting AWS later
Replace the function bodies in `src/services/*.ts` with `fetch(import.meta.env.VITE_API_BASE_URL + ...)` calls to API Gateway + Lambda (resume upload via S3 presigned URL, Bedrock for matching/tailoring/cover letters, DynamoDB for applications). Never put AWS keys in frontend code; copy `.env.example` to `.env.local` for non-secret settings only.

## Notes
- Applications are never submitted for you. "Apply" opens the job link in a new tab; you mark status yourself.
- Scanned (image-only) PDFs cannot be read by the local extractor.
- Tailoring only reorders skills you already have; it never adds skills, projects or experience.
