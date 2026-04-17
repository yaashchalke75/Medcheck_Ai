# MediCheck AI — AI-Based Symptom Checker

A modern, AI-powered symptom checker web application built with React and Vite. Users can select symptoms, get instant AI-driven health analysis, view possible conditions with risk levels, and track their history — all without any backend or database.

---

## Features

- **AI Symptom Analysis** — Select from 30+ symptoms and receive instant condition predictions with probability scores
- **Risk Level Badges** — Each condition is flagged as Low, Medium, or High risk
- **Visual Charts** — Pie chart and bar chart breakdown of results using Recharts
- **Analysis History** — All checks are saved locally and can be reviewed anytime
- **Mock Authentication** — Register and login with JWT-style auth stored in localStorage
- **Protected Routes** — Dashboard is only accessible after login
- **Profile Page** — View stats, account info, and manage your data
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Premium UI** — Glassmorphism, gradient cards, animations, and react-icons throughout

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 (with Vite 8 + Rolldown) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite` plugin) |
| Routing | React Router DOM v7 |
| Charts | Recharts |
| Icons | React Icons (Remix Icon set) |
| Notifications | react-hot-toast |
| Auth | Mock JWT (localStorage) |
| Data Storage | localStorage (no backend required) |
| Build Tool | Vite 8 |

---

## Project Structure

```
symptom-checker/
├── src/
│   ├── components/
│   │   ├── DashboardLayout.jsx   # Sidebar + topbar shell
│   │   └── ResultCharts.jsx      # Pie + bar charts for results
│   ├── context/
│   │   └── AuthContext.jsx       # Global auth state
│   ├── pages/
│   │   ├── LandingPage.jsx       # Public marketing page
│   │   ├── LoginPage.jsx         # Login form
│   │   ├── RegisterPage.jsx      # Registration form
│   │   ├── DashboardHome.jsx     # Dashboard overview
│   │   ├── SymptomChecker.jsx    # 3-step symptom checker flow
│   │   ├── HistoryPage.jsx       # Past analyses list + modal
│   │   └── ProfilePage.jsx       # User profile and account info
│   ├── routes/
│   │   └── ProtectedRoute.jsx    # Auth guard for dashboard
│   ├── services/
│   │   ├── mockData.js           # Symptoms list + condition groups
│   │   └── api.js                # Mock API with artificial delay
│   ├── utils/
│   │   ├── auth.js               # Token save/load/clear helpers
│   │   ├── users.js              # Register/login with localStorage
│   │   └── history.js            # History save/load/clear helpers
│   ├── styles/
│   │   └── global.css            # Tailwind v4 theme + custom utilities
│   └── App.jsx                   # Route definitions
├── index.html
├── vite.config.js
├── postcss.config.js
└── package.json
```

---

## Installation

Make sure you have **Node.js 18+** installed.

**1. Clone or download the project**

```bash
git clone <your-repo-url>
cd "AI-based Symptom Checker/symptom-checker"
```

**2. Install dependencies**

```bash
npm install
```

---

## Running the Project

**Development server**

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

**Production build**

```bash
npm run build
```

**Preview production build**

```bash
npm run preview
```

---

## Usage

1. Open the app and land on the **home page**
2. Click **Get Started Free** or **Sign Up** to create an account
3. Log in and reach the **Dashboard**
4. Click **Symptom Checker** in the sidebar
5. Search or click symptoms to select them, then hit **Analyze Symptoms**
6. View your results — conditions, risk levels, and charts
7. All checks are saved automatically to **History**
8. Access your profile via the avatar dropdown in the top-right corner

---

## Notes

- No backend or database is required — all data is stored in the browser's `localStorage`
- Auth tokens are mock JWTs generated client-side for demo purposes
- Symptom analysis is powered by a local rule-based engine (`mockData.js`), not a real medical API
- This project is for **educational and demonstration purposes only** and is not a substitute for professional medical advice

---

## License

MIT
