import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import recipesData from './data/recipes.json';
import eventsData from './data/events.json';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import RecipeHub from './components/RecipeHub.jsx';
import OfflineArchive from './components/OfflineArchive.jsx';
import ArchitectureSection from './components/ArchitectureSection.jsx';
import RecipeModal from './components/RecipeModal.jsx';
import SubmitModal from './components/SubmitModal.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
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
    <div className="min-h-screen bg-[#F7F8F9] text-[#0C0D15]">
      <div className="flex min-h-screen flex-col">
        <Navbar onOpenSubmit={() => setIsSubmitOpen(true)} />

        <main className="flex-1">
          <Hero />
          <RecipeHub
            recipes={recipesData}
            onSelectRecipe={(recipe) => setSelectedRecipe(recipe)}
            onOpenSubmit={() => setIsSubmitOpen(true)}
          />
          <OfflineArchive
            events={eventsData}
            onOpenSubmit={() => setIsSubmitOpen(true)}
          />
          <ArchitectureSection />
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

      {/* Recipe Detail Modal */}
      <RecipeModal
        recipe={selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
      />

      {/* Submit Recipe / Co-creation Modal */}
      <SubmitModal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
      />
    </div>
  );
}
