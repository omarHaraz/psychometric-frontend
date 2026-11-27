# Psychometric Assessment Platform - Frontend

The frontend client application for the **Psychometric Assessment Platform** (Arab Experts Institute / معهد الخبراء العرب).

This application provides the candidate test-taking interface, authentication flows, and administrative management dashboard for psychometric evaluations, cognitive tests, situational judgment tests (SJT), and Nafis programs.

---

## 📁 Repository Structure

```
.
├── CNAME                    # Custom domain mapping (psychometricarab.com)
├── favicon.ico              # Platform favicon
├── index.html               # Root entry point (redirects to auth/login.html)
├── package.json             # Local runner configuration and dev scripts
├── admin/                   # Administrative portal
│   ├── components/          # Reusable HTML components (navbar, sidebar)
│   ├── pages/               # Admin pages (dashboard, candidates, item bank, nafis)
│   ├── assets/              # Material Dashboard assets (CSS, JS, fonts, images)
│   └── shared/              # Admin configs
├── auth/                    # Authentication portal
│   ├── login.html           # Sign in page
│   ├── signup.html          # Registration page
│   ├── forgot-password.html # Password reset request
│   ├── verify-reset.html    # OTP code verification
│   ├── reset-password.html  # New password entry
│   └── js/ & services/      # Auth client logic and AuthService
├── candidate/               # Candidate evaluation portal
│   ├── index.html           # Candidate exam session & dashboard
│   └── assets/js/           # candidate-app.js (test runner, timer, scoring)
├── shared/                  # Shared utilities and configurations
│   ├── config/              # Central API configuration (api-config.js)
│   ├── services/            # Shared services (AuthService.js)
│   └── css/ & img/          # Shared styles and logos
└── assets/                  # Root global assets
```

---

## 🚀 How to Run the Frontend Locally

Because the frontend uses **JavaScript ES Modules** (`import`/`export`) and dynamic component templates loaded via `fetch()`, files must be served over an HTTP server (not directly opened via `file://` protocol, which modern browsers block due to CORS security rules).

### Option 1: Using Node / npx (Recommended)

Port `3000` is pre-configured and allowed in the backend CORS settings:

```bash
# Using npm script:
npm start

# Or directly with npx serve:
npx serve -l 3000 .
```

Then open your browser at:
👉 **`http://localhost:3000`**

---

### Option 2: Using Python 3

```bash
# Run Python's built-in HTTP server on port 3000:
python3 -m http.server 3000
```

Then open your browser at:
👉 **`http://localhost:3000`**

---

### Option 3: VS Code / IDE Live Server

If using Visual Studio Code:
1. Install the **Live Server** extension (`ritwickdey.LiveServer`).
2. Right-click `index.html` and select **"Open with Live Server"**.

---

## ⚙️ Backend API Configuration

The frontend automatically detects whether you are running in a local or production environment inside `shared/config/api-config.js`:

```javascript
const isLocal = typeof window !== 'undefined' && (
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.protocol === 'file:'
);

export const API_BASE = isLocal 
    ? 'http://localhost:8081' 
    : 'https://api.psychometricarab.com';
```

- **Local Development**: Requests are sent to `http://localhost:8081` (Spring Boot default local port).
- **Production**: Requests are sent to `https://api.psychometricarab.com`.

If your backend is running on a different port or a Cloudflare tunnel during local development, update the fallback URL in `shared/config/api-config.js` (and `assets/js/api-config.js`, `admin/shared/config/api-config.js`, `auth/services/api-config.js`).

---

## 🌐 Deployment

### GitHub Pages
This repository is structured to be served directly from the repository **root (`/`)** on the `main` branch.
- **Custom Domain**: The repository contains `CNAME` set to `psychometricarab.com`.
- In GitHub repository settings: **Settings > Pages > Source: Deploy from a branch (`main` / `/ (root)`)**.

### Other Hosting Platforms
Compatible out-of-the-box with **Cloudflare Pages**, **Vercel**, **Netlify**, or **AWS S3 / CloudFront** static site hosting by pointing the publish directory to the repository root.
