"use client"

import * as React from "react"
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom"
import { Navbar } from "@/components/Navbar"
import { FooterWrapper } from "@/components/FooterWrapper"
import { ScrollToTop } from "@/components/ScrollToTop"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { HomePage } from "@/pages/HomePage"
import { AboutPage } from "@/pages/AboutPage"
import { JobsPage } from "@/pages/JobsPage"
import { ProjectsPage } from "@/pages/ProjectsPage"
import { HackathonsPage } from "@/pages/HackathonsPage"
import { SponsorsPage } from "@/pages/SponsorsPage"
import { NetworkPage } from "@/pages/NetworkPage"
import { BuilderProfilePage } from "@/pages/BuilderProfilePage"
import { PrivacyPage } from "@/pages/PrivacyPage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import { DashboardPage } from "@/pages/DashboardPage"
import { PricingUpgradePage } from "@/pages/PricingUpgradePage"
import { AdminDashboardPage } from "@/pages/AdminDashboardPage"
import { networkApi } from "@/services/networkApi"

function GlobalOAuthListener() {
  const navigate = useNavigate()

  React.useEffect(() => {
    if (typeof window === "undefined") return

    const hasAccessToken =
      (window.location.hash && window.location.hash.includes("access_token")) ||
      (window.location.search && window.location.search.includes("access_token"))

    // Capture return_to before URL scrubbing
    const initialSearch = new URLSearchParams(window.location.search);
    const initialHash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
    const urlReturnTo = initialSearch.get("return_to") || initialHash.get("return_to");
    if (urlReturnTo) {
      try { localStorage.setItem("reco_return_to", urlReturnTo); } catch (_) {}
    }

    const effectiveReturnTo = urlReturnTo || localStorage.getItem("reco_return_to");

    // Immediate forward if already authenticated
    if (!hasAccessToken && effectiveReturnTo) {
      const token = networkApi.getToken();
      if (token) {
        localStorage.removeItem("reco_return_to");
        try {
          const targetUrl = new URL(effectiveReturnTo);
          targetUrl.searchParams.set("sso_token", token);
          window.location.href = targetUrl.toString();
          return;
        } catch {
          window.location.href = effectiveReturnTo;
          return;
        }
      }
    }

    if (hasAccessToken) {
      networkApi.handleOAuthCallback().then((res) => {
        if (res?.user) {
          window.dispatchEvent(new Event("reco_auth_changed"));
          
          const returnTo = effectiveReturnTo || localStorage.getItem("reco_return_to");
          
          if (returnTo) {
            localStorage.removeItem("reco_return_to");
            const token = networkApi.getToken();
            try {
              const targetUrl = new URL(returnTo);
              if (token) targetUrl.searchParams.set("sso_token", token);
              window.location.href = targetUrl.toString();
              return;
            } catch {
              window.location.href = returnTo;
              return;
            }
          }

          if (window.location.pathname === "/" || window.location.pathname === "") {
            navigate("/network");
          }
        }
      });
    }
  }, [navigate])

  return null
}

function AppContent() {
  const location = useLocation()
  const [heroImageReady, setHeroImageReady] = React.useState(false)

  React.useEffect(() => {
    let settled = false
    const done = () => {
      if (!settled) {
        settled = true
        setHeroImageReady(true)
      }
    }
    const img = new Image()
    img.onload = done
    img.onerror = done
    img.src = "/twitter-image.png"
    if (img.complete) done()
    const fallback = window.setTimeout(done, 1500)
    return () => window.clearTimeout(fallback)
  }, [])

  if (!heroImageReady) {
    return (
      <div className="min-h-screen w-full bg-[#09090b] text-white flex flex-col items-center justify-center gap-4">
        <img src="/logo-white.png" alt="Reco Labs" className="h-10 w-auto animate-pulse" />
        <span className="font-mono text-xs tracking-widest uppercase text-[#C7A8FF]">
          Loading Reco Labs...
        </span>
      </div>
    )
  }

  return (
    <div className="relative w-full overflow-x-clip font-sans selection:bg-[#FFBD4F] selection:text-[#15141A] bg-white min-h-screen flex flex-col justify-between">
      {/* Floating Pill Navigation */}
      <Navbar />

      {/* Dynamic Route Pages with Strict Flex Constraint */}
      <main className="w-full flex-grow">
        <ErrorBoundary key={location.pathname}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/project" element={<ProjectsPage />} />
            <Route path="/hackathons" element={<HackathonsPage />} />
            <Route path="/hackathon" element={<HackathonsPage />} />
            <Route path="/sponsors" element={<SponsorsPage />} />
            <Route path="/sponsor" element={<SponsorsPage />} />
            <Route path="/network" element={<NetworkPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/pricing" element={<PricingUpgradePage />} />
            <Route path="/upgrade" element={<PricingUpgradePage />} />
            <Route path="/payment" element={<PricingUpgradePage />} />
            <Route path="/builder/:username" element={<BuilderProfilePage />} />
            <Route path="/builders/:username" element={<BuilderProfilePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/privary" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </main>

      {/* Torn Poster Pushpin Footer on Every Page (Hidden automatically on /projects) */}
      <FooterWrapper />
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <GlobalOAuthListener />
      <AppContent />
    </BrowserRouter>
  )
}

export default App
