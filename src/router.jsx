import { createContext, useContext, useState, useEffect } from "react";

import LandingPage from "./pages/landing/LandingPage";
import { LoginPage, SignupPage } from "./pages/auth/AuthPages";
import OnboardingPage from "./pages/onboarding/OnboardingPage";
import DashboardPage from "./pages/dashboard/DashboardPage";
import { ValidatorIntakePage } from "./pages/validator/ValidatorIntakePage";
import { ValidatorResultsPage } from "./pages/validator/ValidatorResultsPage";
import { RoadmapIntakePage } from "./pages/roadmap/RoadmapIntakePage";
import { RoadmapViewPage } from "./pages/roadmap/RoadmapViewPage";
import { ToolsPage } from "./pages/tools/ToolsPage";
import { MarketingPlannerIntakePage, MarketingPlanResultsPage } from "./pages/marketing/MarketingPlannerPage";
import { StoriesListPage, StoryDetailPage } from "./pages/stories/StoriesPage";
import { NotesPage } from "./pages/notes/NotesPage";
import { InvestorsPage } from "./pages/investors/InvestorsPage";
import { PitchDeckIntakePage, PitchDeckViewPage } from "./pages/pitchdeck/PitchDeckPage";
import { HealthScorePage } from "./pages/healthscore/HealthScorePage";
import { SimulatorPage } from "./pages/simulator/SimulatorPage";
import { ProfilePage } from "./pages/profile/ProfilePage";

// Simple hash-based router context
const RouterContext = createContext({ path: "/", navigate: () => {}, params: {} });
export const useRouter = () => useContext(RouterContext);

// Custom useNavigate hook - drop-in replacement for react-router-dom
export function useNavigate() {
  const { navigate } = useRouter();
  return navigate;
}

// Custom useParams hook - drop-in replacement for react-router-dom
export function useParams() {
  const { params } = useRouter();
  return params;
}

// Simple hash router component
function HashRouter({ children }) {
  const [state, setState] = useState(() => {
    const hash = window.location.hash.slice(1) || "/";
    return { path: hash, params: {} };
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || "/";
      setState(prev => ({ ...prev, path: hash }));
    };
    window.addEventListener("hashchange", handleHashChange);
    // Set initial hash if empty
    if (!window.location.hash) {
      window.location.hash = "#/";
    }
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigate = (to) => {
    window.location.hash = to.startsWith("#") ? to : "#" + to;
  };

  return (
    <RouterContext.Provider value={{ ...state, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

// Route matching utility
function matchRoute(pattern, path) {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  
  if (patternParts.length !== pathParts.length) return null;
  
  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(":")) {
      params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  return params;
}

// Routes component
function Routes({ routes }) {
  const { path, navigate } = useRouter();
  
  for (const route of routes) {
    const params = matchRoute(route.path, path);
    if (params !== null) {
      return (
        <RouterContext.Provider value={{ path, navigate, params }}>
          {route.element}
        </RouterContext.Provider>
      );
    }
  }
  return (
    <RouterContext.Provider value={{ path, navigate: () => {}, params: {} }}>
      {routes[routes.length - 1]?.element || null}
    </RouterContext.Provider>
  );
}

// Navigate component for programmatic navigation
function Navigate({ to }) {
  const { navigate } = useRouter();
  useEffect(() => {
    navigate(to);
  }, [to, navigate]);
  return null;
}

// Link component - drop-in replacement for react-router-dom Link
export function Link({ to, children, className, onClick, ...props }) {
  const { navigate } = useRouter();
  
  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
    
    // Handle hash links (like /#features) - let browser handle scrolling
    if (to.includes('#')) {
      // Don't prevent default for hash links
      return;
    }
    
    // Don't navigate if default was prevented or it's an external link
    if (!e.defaultPrevented && !to.startsWith("http")) {
      e.preventDefault();
      navigate(to);
    }
  };
  
  return (
    <a href={to} className={className} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

// useLocation hook - drop-in replacement for react-router-dom
export function useLocation() {
  const { path } = useRouter();
  return { pathname: path };
}

export { HashRouter, Routes, Navigate };

// Main router with all routes
export default function Router() {
  const [user, setUser] = useState({ name: "Alex" });

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const routes = [
    { path: "/", element: <LandingPage /> },
    { path: "/login", element: <LoginPage /> },
    { path: "/signup", element: <SignupPage /> },
    { path: "/onboarding", element: <OnboardingPage /> },
    { path: "/dashboard", element: <DashboardPage user={user} onLogout={handleLogout} /> },
    { path: "/validator", element: <ValidatorIntakePage user={user} onLogout={handleLogout} /> },
    { path: "/validator/results/:id", element: <ValidatorResultsPage user={user} onLogout={handleLogout} /> },
    { path: "/roadmap", element: <RoadmapIntakePage user={user} onLogout={handleLogout} /> },
    { path: "/roadmap/:id", element: <RoadmapViewPage user={user} onLogout={handleLogout} /> },
    { path: "/tools", element: <ToolsPage user={user} onLogout={handleLogout} /> },
    { path: "/marketing-planner", element: <MarketingPlannerIntakePage user={user} onLogout={handleLogout} /> },
    { path: "/marketing-planner/:id", element: <MarketingPlanResultsPage user={user} onLogout={handleLogout} /> },
    { path: "/stories", element: <StoriesListPage user={user} onLogout={handleLogout} /> },
    { path: "/stories/:id", element: <StoryDetailPage user={user} onLogout={handleLogout} /> },
    { path: "/notes", element: <NotesPage user={user} onLogout={handleLogout} /> },
    { path: "/investors", element: <InvestorsPage user={user} onLogout={handleLogout} /> },
    { path: "/pitch-deck", element: <PitchDeckIntakePage user={user} onLogout={handleLogout} /> },
    { path: "/pitch-deck/:id", element: <PitchDeckViewPage user={user} onLogout={handleLogout} /> },
    { path: "/health-score", element: <HealthScorePage user={user} onLogout={handleLogout} /> },
    { path: "/simulator", element: <SimulatorPage user={user} onLogout={handleLogout} /> },
    { path: "/profile", element: <ProfilePage user={user} onLogout={handleLogout} /> },
    { path: "*", element: <LandingPage /> },
  ];

  return (
    <HashRouter>
      <Routes routes={routes} />
    </HashRouter>
  );
}
