# StartupPilot AI — Frontend Prototype

An AI-powered startup growth and validation platform that helps aspiring founders turn ideas into actionable startup plans — covering validation, roadmaps, marketing, pitch decks, investor discovery, and growth simulation, all in one place.

> ⚠️ **This is a frontend-only prototype.** There is no backend, database, or real AI integration. All data (scores, reports, charts, recommendations) is mocked with static JSON and simulated loading states to demonstrate the intended user experience.

Live UI reference inspiration: [validatorai.com](https://validatorai.com/)

---

## ✨ Features

| # | Module | Description |
|---|--------|-------------|
| 1 | **AI Startup Validator** | Market analysis, competitors, target audience, risks, revenue model |
| 2 | **AI Roadmap Generator** | Step-by-step startup journey from idea to launch |
| 3 | **Free Tool Recommendation Engine** | Curated dev, design, marketing, analytics & AI tools |
| 4 | **AI Marketing Planner** | Content ideas, social media strategy, SEO suggestions |
| 5 | **Startup Story Learning Hub** | Success stories, failures, growth strategies, lessons learned |
| 6 | **Personal Notes & Learning Management** | Save insights, ideas, and action items |
| 7 | **Investor Discovery Module** | Investor database by domain and funding stage |
| 8 | **AI Pitch Deck Generator** | Problem, solution, market, business model, funding pitch |
| 9 | **Startup Health Score** | AI-based evaluation with improvement suggestions |
| 10 | **AI Startup Simulator** | Predicts startup outcomes based on user decisions |

---

## 🛠️ Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **React Router DOM** — routing
- **Recharts** — charts & data visualization
- **Lucide React** — icons
- **Mock JSON / Context API / localStorage** — simulated app state (no backend)

---

## 📂 Project Structure

```
src/
├── components/        # Shared UI: Navbar, Sidebar, Button, Card, ScoreRing, Modal, etc.
├── layouts/            # MarketingLayout, AppLayout, AuthLayout
├── pages/
│   ├── landing/
│   ├── auth/
│   ├── onboarding/
│   ├── dashboard/
│   ├── validator/
│   ├── roadmap/
│   ├── tools/
│   ├── marketing-planner/
│   ├── stories/
│   ├── notes/
│   ├── investors/
│   ├── pitch-deck/
│   ├── health-score/
│   ├── simulator/
│   └── profile/
├── mock/               # Static mock data for every module
├── context/            # AppContext — user, notes, saved items, theme
├── router.jsx
└── App.jsx
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/startuppilot-ai-frontend.git
cd startuppilot-ai-frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🧭 App Flow

```
Landing Page → Signup/Login → Onboarding → Dashboard
   → Validate Idea → Generate Roadmap → Explore Tools
   → Build Marketing Plan → Read Startup Stories → Save Notes
   → Discover Investors → Generate Pitch Deck
   → Track Health Score → Run Growth Simulation
```

Every AI-driven action (validation, roadmap generation, pitch deck, simulation, etc.) shows a simulated "AI thinking" loading state before revealing mocked results, to demonstrate the intended production behavior.

---

## 📌 Notes for Developers

- All "AI-generated" content lives in `/src/mock/` — replace these with real API calls (Gemini AI + Express/MongoDB backend) when integrating the full stack version.
- App-wide state (user profile, saved notes, saved tools, saved investors, roadmap progress) is handled via React Context and/or `localStorage` — swap with real auth/DB persistence in production.
- Design tokens (colors, spacing, fonts) are defined in `tailwind.config.js` for easy theming.
- This prototype is built for demoing UI/UX and product flow — not for production use.

---

## 🗺️ Roadmap (Post-Prototype)

- [ ] Integrate Gemini AI for real validation, roadmap, marketing, pitch deck & simulation outputs
- [ ] Build Node.js/Express backend with MongoDB
- [ ] Add real authentication (JWT / Google OAuth)
- [ ] Connect Investor Discovery to a real/curated investor dataset
- [ ] Add PDF export for Validator Reports, Roadmaps, and Pitch Decks
- [ ] Add dark mode

---

## 📄 License

This project is for educational/demo purposes. Add a license of your choice (MIT recommended) before public release.

---

## 👤 Author

Built by **Vedant Kulkarni**
📧 kulkarnivedant60@gmail.com
🔗 [LinkedIn](https://linkedin.com/in/vedant-kulkarni) · [GitHub](https://github.com/Vedu544)
