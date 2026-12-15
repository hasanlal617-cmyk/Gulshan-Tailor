# Gulshan Tailor — Official Brand Website & Admin Dashboard

Full-stack React + Vite + Tailwind CSS + GSAP + Node/Express + MongoDB + Cloudinary web application crafted to match the official **Gulshan Tailor** visiting card and Jogeshwari West showroom identity.

## Brand Identity & Palette
- **Primary Green:** `#087A45`
- **Dark Green:** `#174B35`
- **Brand Orange:** `#E87932`
- **Light Orange:** `#F4A16B`
- **Pure White:** `#FFFFFF`
- **Warm Cream:** `#F8F7F2`
- **Dark Text:** `#252525`
- **Light Grey:** `#F1F1ED`

## Shop Details
- **Proprietors:** Juned U. Lal (`9820108474`) & Zaid U. Lal (`9820104696`)
- **Address:** Habib Park Shop No.1, Opp. Jogeshwari Rly Stn. (W), Mumbai - 400 102.
- **Hours:** 11:00 a.m. to 8:00 p.m. (`THURSDAY CLOSED`)

## Setup & Running Locally

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your `MONGO_URI` and `CLOUDINARY_*` keys:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/gulshan-tailor
   JWT_SECRET=your_secret
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
   > Note: If MongoDB or Cloudinary credentials are not yet configured locally, the server automatically uses a local JSON & `/uploads` fallback so you can preview and test all upload, edit, delete, and enquiry features immediately.

3. **Run development servers (Express API + Vite React):**
   ```bash
   npm run dev
   ```
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Admin Dashboard
- URL: `/admin` (or `/admin/login`)
- Default seeded credentials: `admin@gulshantailor.in` / `Gulshan@2026`
- Features: Single & multi-image upload, edit title/description/category/image, delete image, category filtering, customer enquiry status management, and password update.
