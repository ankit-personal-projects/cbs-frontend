# Mini Core Banking System — React Frontend

A replacement for the Vue 3 + Vuetify frontend from the Mini CBS learning project. **This ZIP covers the agreed Day 2 scope** and connects to the existing Node.js + Express + Sequelize + MySQL backend. It is a simulated banking application, not a production banking system.

## Stack

- React 18 + Vite 7 (JavaScript)
- Material UI (MUI) 6 + MUI Icons + Emotion
- Redux Toolkit + React Redux
- React Router DOM
- Axios
- Framer Motion
- Formik + Yup
- Vitest

## Getting started (Windows / PowerShell)

Requirements: Node.js 20.19+ or 22.12+ (a supported LTS release is recommended), npm, and the existing Mini CBS Express backend.

1. Extract the ZIP. Rename your current Vue frontend to `frontend-vue` if you want to keep it for reference. Copy this new `frontend` directory beside your existing `backend`.
2. Open a terminal inside the new `frontend` directory:

    ```powershell
    npm ci
    Copy-Item .env.example .env
    npm run dev
    ```

   On macOS/Linux: `cp .env.example .env` instead of `Copy-Item`.

3. In the new frontend's `.env`, set:

    ```env
    VITE_API_BASE_URL=http://localhost:5000/api
    ```

   The development fallback is the same URL. In production, explicitly set the variable to the deployed API base URL. Vite environment variables beginning with `VITE_` are public; never put database credentials or JWT secrets in them. Restart Vite after changing the environment.

4. Start your **existing backend** in a separate terminal:

    ```powershell
    cd backend
    npm run dev
    ```

   Ensure the backend migrations and Day 2 seeders have already run, MySQL is available, and your backend's `FRONTEND_URL=http://localhost:5173`. Vite uses strict port 5173 so it will report a port conflict instead of silently selecting a different port.

5. Visit http://localhost:5173 and sign in with the existing admin or customer credentials from your database. There is no hardcoded authentication or mock data in the application.

## Implemented

- Shared login form, email/password validation, password visibility, and readable API errors.
- Browser autofill-friendly labels and native login input values.
- Role-based redirect and protected routes for ADMIN and CUSTOMER.
- Redux Toolkit authentication state and async thunks, Axios interceptors, sessionStorage token persistence, session restoration using `/auth/me`, and logout.
- Responsive MUI sidebar and sticky header. The drawer occupies its own flex column on desktop, and overlays the content on mobile; there is no duplicated margin or padding.
- Admin/customer dashboards connected to the corresponding existing dashboard API.
- Customer profile showing the authenticated user's login details.
- Change Password UI connected to the existing API, for both user roles.
- Framer Motion entrance animations with reduced-motion preference.
- Lazy-loaded route components and Vercel SPA routing configuration.

## Not implemented yet

The Day 2 Express dashboard endpoints only return welcome messages. Dashboard metrics are intentionally marked as not connected (rather than displaying invented balances). Customer CRUD, personal banking details, accounts, deposits, withdrawals, fund transfers and transaction history are upcoming Day 3–8 modules. Navigation is included, with clear placeholder screens. No transaction is sent to a non-existent endpoint.

## REST API contract (unchanged)

| Method | Endpoint | Request / notes |
| --- | --- | --- |
| POST | /api/auth/login | `{ email, password }`; response `{ success, message, data: { token, user } }` |
| GET | /api/auth/me | Bearer token; response `{ success, data: user }` |
| PUT | /api/auth/change-password | Bearer token; `{ currentPassword, newPassword }` |
| GET | /api/admin/dashboard | ADMIN Bearer token; `{ success, message }` |
| GET | /api/customer/dashboard | CUSTOMER Bearer token; `{ success, message }` |

User roles must be uppercase `ADMIN` or `CUSTOMER`. Authentication/authorization are enforced by your Express middleware; frontend guards are for navigation, not a replacement for backend authorization. Logout removes the client-side JWT; it cannot revoke tokens on the server with the current backend. Use fictional data only.

## Project structure

```text
frontend/
├── public/
├── src/
│   ├── app/                 # Redux store
│   ├── components/          # Reusable UI, dashboard content, fields
│   ├── features/auth/       # RTK auth slice and tests
│   ├── layouts/             # Responsive shared portal layout, role-based menus
│   ├── pages/
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── common/
│   │   └── customer/
│   ├── routes/              # Guest/role guards + lazy routes
│   ├── services/            # API instance and service methods
│   ├── styles/              # MUI theme
│   ├── utils/               # Session storage, API errors
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
└── vite.config.js
```

## Scripts

```bash
npm run dev       # local Vite server
npm test          # authentication tests with mocked Axios responses
npm run build     # production bundle in dist/
npm run preview   # preview the production build (set VITE_API_BASE_URL before building)
```

## Deploy to Vercel

- Push the frontend source to your GitHub repo; do not commit `.env`, `node_modules`, or `dist`.
- Import the repository into Vercel; choose the Vite preset. Set root directory to `frontend` for a monorepo, or leave it at the repository root for a frontend-only repo.
- Install command: `npm ci`; build command: `npm run build`; output directory: `dist`.
- Environment variable: `VITE_API_BASE_URL=https://your-express-backend.example/api` (replace with your actual backend URL).
- `vercel.json` is provided so browser refresh works on nested React Router URLs.
- On your backend hosting provider, set `FRONTEND_URL` to the deployed Vercel origin (no trailing path) and redeploy. Verify login and role guard access. HTTPS and actual backend RBAC are required.

## Troubleshooting

- **Network Error:** Check the backend, the frontend environment variable, and the exact CORS origin. Postman succeeding does not prove browser CORS is configured.
- **Login failed with HTTP 200:** Compare the response structure to the API contract above.
- **Page not found after refresh on hosting:** Make sure the SPA rewrite is deployed from `vercel.json`.
- **Port 5173 in use:** Stop the old Vue dev server (or intentionally update both Vite's port and the backend CORS origin).
- **Production preview missing API URL:** Create the environment file and set the API URL before `npm run build`.
