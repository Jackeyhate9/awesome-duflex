import React, { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import recipesData from './data/recipes.json';
import eventsData from './data/events.json';
import Navbar from './components/Navbar.jsx';
import SubmitModal from './components/SubmitModal.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import RecipesHubPage from './pages/RecipesHubPage.jsx';
import RecipeDetailPage from './pages/RecipeDetailPage.jsx';
import EventsArchivePage from './pages/EventsArchivePage.jsx';
import EventDetailPage from './pages/EventDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';

function ScrollToTopOnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <HashRouter>
      <ScrollToTopOnNavigate />
      <div className="min-h-screen bg-[#F7F8F9] text-[#0C0D15]">
        <div className="flex min-h-screen flex-col">
          <Navbar onOpenSubmit={() => setIsSubmitOpen(true)} />

          <main className="flex-1">
            <Routes>
              {/* Level-1: Lean Brand & Track Portal */}
              <Route
                path="/"
                element={
                  <HomePage
                    recipes={recipesData}
                    events={eventsData}
                    onOpenSubmit={() => setIsSubmitOpen(true)}
                  />
                }
              />

              {/* Level-2: Scenario Recipes Hub & Track Sub-pages */}
              <Route
                path="/recipes"
                element={
                  <RecipesHubPage
                    recipes={recipesData}
                    onOpenSubmit={() => setIsSubmitOpen(true)}
                  />
                }
              />
              <Route
                path="/recipes/track/:trackSlug"
                element={
                  <RecipesHubPage
                    recipes={recipesData}
                    onOpenSubmit={() => setIsSubmitOpen(true)}
                  />
                }
              />

              {/* Level-3: Individual Scenario Recipe Deep Detail Page */}
              <Route
                path="/recipes/:recipeId"
                element={
                  <RecipeDetailPage
                    recipes={recipesData}
                    events={eventsData}
                  />
                }
              />

              {/* Level-2: Offline Co-Creation Events Archive */}
              <Route
                path="/events"
                element={
                  <EventsArchivePage
                    events={eventsData}
                    recipes={recipesData}
                  />
                }
              />

              {/* Level-3: Individual Offline Event Detail & Precipitated Recipes */}
              <Route
                path="/events/:eventId"
                element={
                  <EventDetailPage
                    events={eventsData}
                    recipes={recipesData}
                    onOpenSubmit={() => setIsSubmitOpen(true)}
                  />
                }
              />

              {/* Level-2: About DuFlex Architecture & Community Guide */}
              <Route
                path="/about"
                element={
                  <AboutPage onOpenSubmit={() => setIsSubmitOpen(true)} />
                }
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>

        {/* Official OpenBMB Frosted Floating Back-to-Top Button */}
        {showBackTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="回到顶部"
            className="fixed bottom-8 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#757F9C]/20 bg-white/85 text-[#464C5E] shadow-[0_12px_30px_rgba(34,39,52,0.12)] backdrop-blur-lg transition-all hover:-translate-y-0.5 hover:text-[#315EFE]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}

        {/* Global Submit Recipe / Co-creation Modal */}
        <SubmitModal
          isOpen={isSubmitOpen}
          onClose={() => setIsSubmitOpen(false)}
        />
      </div>
    </HashRouter>
  );
}
