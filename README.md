# 🎬 CineVerse — Movie Review Platform

> A production-ready, cinematic dark-mode movie review frontend built with React + Vite, tailored to integrate with a Spring Boot backend.

## ✨ Features

- 🎭 **Cinematic UI** — Glassmorphism, gradient effects, dark mode
- 🔐 **JWT Authentication** — Login, Register, session persistence
- 🎬 **Movie Discovery** — Search, filter by genre, sort
- ⭐ **Review System** — Create, edit, delete, like reviews
- 📱 **Fully Responsive** — Mobile-first design
- ✨ **Framer Motion** — Smooth page & component animations
- 🔄 **Redux Toolkit** — Global state management
- 🍞 **Toast Notifications** — Feedback for all actions
- 💀 **Skeleton Loading** — Premium loading states

---

## 📁 Project Structure

```
cineverse/
├── src/
│   ├── components/
│   │   ├── common/       # StarRating, Modal, Badge, Skeleton, EmptyState, AnimatedCounter
│   │   ├── layout/       # Navbar, Footer
│   │   ├── movies/       # MovieCard
│   │   └── reviews/      # ReviewCard, ReviewForm
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── SignupPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── MovieDetailsPage.jsx
│   │   ├── UserProfilePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── UnauthorizedPage.jsx
│   ├── layouts/          # MainLayout, AuthLayout
│   ├── routes/           # AppRouter (Protected/Public routes)
│   ├── services/         # api.js, authService, movieService, reviewService
│   ├── redux/            # store + slices (auth, movie, review)
│   ├── hooks/            # useAuth, useDebounce
│   ├── utils/            # constants, helpers
│   └── styles/           # globals.css (Tailwind + custom)
├── .env                  # Environment variables
├── vite.config.js        # Vite + proxy config
├── tailwind.config.js
└── package.json
```

---

## 🚀 Getting Started

### Step 1: Install Node.js

> Node.js is required to run this project.

1. Download from: **https://nodejs.org** (LTS version recommended)
2. Install it — this also installs `npm` and `npx`
3. Restart your terminal or PowerShell after installation

Verify installation:
```powershell
node --version   # Should print v18.x or higher
npm --version    # Should print 9.x or higher
```

### Step 2: Open the Project

Open PowerShell or VS Code terminal and navigate to the project:
```powershell
cd "c:\Users\Lenovo\OneDrive\New folder\cineverse"
```

### Step 3: Install Dependencies

```powershell
npm install
```

This installs: React, Vite, Tailwind CSS, Redux Toolkit, Axios, Framer Motion, React Router, and all other packages.

### Step 4: Configure Environment

The `.env` file is already created. Edit it if your Spring Boot runs on a different port:
```env
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_NAME=CineVerse
```

### Step 5: Run the Development Server

```powershell
npm run dev
```

Open your browser at: **http://localhost:5173** 🎬

---

## 🔗 API Integration

The frontend is wired to your Spring Boot backend. Set `VITE_API_BASE_URL` in `.env` to your server URL.

| Frontend Action | API Endpoint |
|---|---|
| Login | `POST /api/auth/login` |
| Register | `POST /api/auth/register` |
| Get Movies | `GET /api/movies` |
| Get Movie | `GET /api/movies/{id}` |
| Search | `GET /api/movies/search?query=...` |
| Get Reviews | `GET /api/reviews/movie/{movieId}` |
| Post Review | `POST /api/reviews` |
| Edit Review | `PUT /api/reviews/{id}` |
| Delete Review | `DELETE /api/reviews/{id}` |
| Like Review | `POST /api/reviews/{id}/like` |
| User Profile | `GET /api/users/profile` |

### Expected Login Response Format

```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary color | `#f43f5e` (Rose/Red) |
| Background | `#080810` (Deep navy-black) |
| Glass effect | `backdrop-blur + rgba overlay` |
| Font (UI) | Inter |
| Font (headings) | Outfit |
| Border radius | `xl` / `2xl` / `3xl` |

---

## 📦 Build for Production

```powershell
npm run build
```

Output goes to `dist/` — ready to deploy to Vercel, Netlify, or any static host.

---

## 🙋 Troubleshooting

| Issue | Fix |
|---|---|
| `node` not found | Install Node.js from nodejs.org |
| API errors (404/500) | Ensure Spring Boot is running on port 8080 |
| CORS errors | Add CORS config in Spring Boot for `http://localhost:5173` |
| Blank movie grid | Mock data (from `constants.js`) will display even without backend |

---

*Built with React 18 + Vite + Tailwind CSS + Redux Toolkit + Framer Motion*
