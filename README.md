# Orvexa E-Commerce

Orvexa is a full-stack MERN e-commerce application with customer shopping flows and an administration dashboard.

## Structure

```text
frontend/   React customer and admin interface
BACKEND/    Express API, Mongoose models, middleware, and configuration
postman/    API collections and workspace configuration
```

## Prerequisites

- Node.js 18 or newer
- MongoDB
- Optional: Cloudinary and Razorpay accounts

## Setup

1. Install dependencies:

   ```powershell
   npm run install-all
   ```

2. Copy `BACKEND/.env.example` to `BACKEND/.env` and fill in the required values.
3. Start both applications:

   ```powershell
   npm run dev
   ```

The storefront runs at `http://localhost:3000` and the API at `http://localhost:4000`.

## Common commands

- `npm run dev` - run frontend and backend together
- `npm run build` - create the production frontend build
- `npm start` - start the backend
- `npm run start:frontend` - start only the storefront
- `npm run start:backend` - start only the API

## Deploy (GitHub + Vercel)

The frontend and API are separate deployments: use GitHub for the source, Vercel for the React storefront, and Render for the Express API. The root `render.yaml` configures the API service.

1. Create a GitHub repository (private is recommended). This project already has a local Git repository and an `origin` remote. Check the remote and branch:

   ```powershell
   git remote -v
   git status --short --branch
   ```

   If `origin` is missing, add it; if it points to the wrong repository, update it:

   ```powershell
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   # Or, if origin already exists:
   git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   ```

   For an empty GitHub repository, push the `main` branch:

   ```powershell
   git push -u origin main
   ```

   If the GitHub repository already has an initial commit (for example, a README), first merge that history:

   ```powershell
   git pull --no-rebase origin main --allow-unrelated-histories
   ```

   Resolve any reported conflicts, commit the merge, then push. `.env` files, dependencies, build output, local uploads, editor settings, and Postman globals are ignored.

2. In Render, create a Blueprint from the GitHub repository and set the variables listed in `render.yaml`. Set `FRONTEND_URL` to your Vercel production URL. Use MongoDB Atlas for `MONGO_URI` (a local MongoDB address will not work on Render).
3. In Vercel, import the same GitHub repository and set **Root Directory** to `frontend`. Add `REACT_APP_API_URL` as `https://YOUR-RENDER-SERVICE.onrender.com/api`, then deploy.
4. Update Render's `FRONTEND_URL` to the final Vercel domain and redeploy the API.

Keep all real credentials in the hosting providers' environment-variable settings, never in GitHub or either `.env.example` file. If a credential was ever committed or pushed, rotate it in its provider before deploying.

## Recommended additions

1. Add automated API and React component tests.
2. Add cart and customer order stock validation on the server.
3. Add product search, category filters, pagination, and sorting.
4. Add wishlists, coupon codes, inventory alerts, and order invoice downloads.
5. Add password reset and email verification rate limiting.
6. Add centralized frontend API error handling and loading state components.
