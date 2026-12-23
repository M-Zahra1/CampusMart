# CampusMart — Assignment 2

A multi-page Next.js 16 + TypeScript app using the public DummyJSON Products API.

## Features
- Home page with featured products
- Products page with live search and category filter
- Dynamic product details route: `/products/[id]`
- Shared layout and navigation
- Server-side data fetching in Server Components
- `loading.tsx`, `error.tsx`, and `not-found.tsx`
- Client Component using `useState`
- Responsive Tailwind CSS layout and accessible form labels

## Run locally
Requirements: Node.js 20.9 or later and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Routes
- `/` — Home
- `/products` — Product catalogue and interactive search/filter
- `/products/1` — Example dynamic product details page

## Public API
DummyJSON Products API: https://dummyjson.com/products

## GitHub submission
Create a GitHub repository, then run:

```bash
git init
git add .
git commit -m "Complete Assignment 2 CampusMart"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/assignment2-campusmart.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username.

## Vercel deployment
1. Push the project to GitHub.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Keep the detected Next.js settings and click **Deploy**.
5. Copy the deployed URL and submit it with the GitHub repository link.
