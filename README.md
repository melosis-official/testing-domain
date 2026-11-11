# Aurelia Motors — Premium Automobile Showroom (Frontend Demo)

A modern, responsive, luxury automobile showroom static web application built with **React 18**, **Vite**, **Tailwind CSS v4**, **React Router DOM**, and **Lucide React**.

> **Important Architecture Note (Frontend Demonstration):**
> This is a **100% static frontend application**. There is **no backend server, no external database, no IndexedDB, and no cookies**. Vehicle inventory and contact inquiries live in JavaScript memory (`React Context`), while the active signed-in demonstration session is preserved across page refreshes (`sessionStorage`, or `localStorage` when "Keep me signed in across tabs" is checked) until you sign out. The authentication system is designed solely for UI/UX demonstration and must not be treated as production security.

---

## Features

- **Home (`/`)**: Full-bleed luxury hero section, 7 featured showroom cards, full 20-vehicle catalog with real-time search (brand/model), price-tier filtering, brand filter, fuel type filter, transmission filter, availability toggle, price/year sorting, Why Choose Us, testimonials, and call-to-action sections.
- **Car Details (`/cars/:id`)**: Interactive multi-image gallery (`CarGallery`), complete INR pricing (`₹XX,XX,XXX`), engine/mileage/seating/exterior/interior specifications, availability indicator, Contact Showroom pre-filled inquiry link, and smart Similar Vehicles recommendations.
- **About Us (`/about`)**: Dealership story, mission & vision, key showroom metrics, trust pillars, and leadership team profiles.
- **Contact (`/contact`)**: Validated showroom inquiry form storing demonstration inquiries in memory (without sending actual emails) alongside showroom address, phone, email, hours, and social links.
- **Authentication (`/login` & `/register`)**: Role-based demonstration authentication (`admin` and `customer`), password visibility toggle, duplicate-email guard during session registration, automatic login upon customer signup, and protected route enforcement.
- **Protected Admin Dashboard (`/admin`)**: Accessible exclusively to users with the `admin` role. Displays live inventory & user metrics, vehicle search, availability toggle, full Add / Edit / Delete vehicle operations, and an in-memory demo user registry table.

---

## Demo Credentials

| Role     | Email                   | Password       | Access Level                         |
| -------- | ----------------------- | -------------- | ------------------------------------ |
| Admin    | `admin@showroom.com`    | `Admin@123`    | Full showroom + `/admin` dashboard   |
| Customer | `customer@showroom.com` | `Customer@123` | Standard member browsing & inquiries |

---

## Tech Stack

- **HTML5 & CSS3**
- **React 18** (functional components, hooks, `React.lazy` & `Suspense`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v6**
- **Lucide React**
- **React Context API** (`AuthContext`, `CarContext`)
- **Vite 6**

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev

# 3. Build production static bundle (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deploying to Vercel (Free Hobby Plan)

This project requires **zero environment variables, zero serverless functions, and zero database services**.

1. Push the repository to GitHub, GitLab, or Bitbucket (or run `vercel` CLI directly).
2. Import the project in the Vercel dashboard:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Deploy. SPA routing (`/` , `/about`, `/contact`, `/login`, `/register`, `/cars/1`, `/admin`) is pre-configured via [`vercel.json`](./vercel.json) so refreshing any route serves `index.html` cleanly without 404 errors.

