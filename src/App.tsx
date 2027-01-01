import { lazy, Suspense, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";
import { useActionLight } from "./components/utils/useActionLight";

import MainContainer from "./components/MainContainer";
import AIBuddy from "./components/ai-buddy";
const MyWorks = lazy(() => import("./pages/MyWorks"));
const Play = lazy(() => import("./pages/Play"));
const NotFound = lazy(() => import("./pages/NotFound"));

const RouteFallback = () => (
  <div className="route-fallback" role="status" aria-live="polite">
    Loading…
  </div>
);

function RoutePosition() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function PortfolioAssistant() {
  const { pathname } = useLocation();
  return pathname === "/" || pathname === "/myworks" ? <AIBuddy /> : null;
}

const App = () => {
  useActionLight();
  return (
    <BrowserRouter>
      <RoutePosition />
      <Routes>
        <Route path="/" element={<MainContainer />} />
        <Route
          path="/myworks"
          element={
            <Suspense fallback={<RouteFallback />}>
              <MyWorks />
            </Suspense>
          }
        />
        <Route
          path="/play"
          element={
            <Suspense fallback={<RouteFallback />}>
              <Play />
            </Suspense>
          }
        />
        {/* Without this, the vercel.json SPA rewrite handed every unmatched
            path to a router that matched nothing, and the visitor got a blank
            page at HTTP 200. */}
        <Route
          path="*"
          element={
            <Suspense fallback={<RouteFallback />}>
              <NotFound />
            </Suspense>
          }
        />
      </Routes>
      <PortfolioAssistant />
      {import.meta.env.VITE_VERCEL_ANALYTICS === "true" && (
        <><Analytics /><SpeedInsights /></>
      )}
    </BrowserRouter>
  );
};

export default App;
