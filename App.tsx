import React, { useState } from 'react';
import { Drink, AppView } from './types';
import { BOND_DRINKS } from './constants';
import { RecipeCard } from './components/RecipeCard';
import { Planner } from './components/Planner';
import { VisualGuideModal } from './components/VisualGuideModal';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.MENU);
  const [selectedDrinks, setSelectedDrinks] = useState<Drink[]>([]);
  const [viewingGuideFor, setViewingGuideFor] = useState<Drink | null>(null);

  const toggleDrink = (drink: Drink) => {
    setSelectedDrinks(prev => {
      const exists = prev.find(d => d.id === drink.id);
      if (exists) {
        return prev.filter(d => d.id !== drink.id);
      } else {
        return [...prev, drink];
      }
    });
  };

  const renderContent = () => {
    switch (currentView) {
      case AppView.MENU:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 px-4 pb-20">
             {BOND_DRINKS.map(drink => (
               <RecipeCard 
                 key={drink.id} 
                 drink={drink} 
                 isSelected={selectedDrinks.some(d => d.id === drink.id)}
                 onToggle={toggleDrink}
                 onViewGuide={(d) => setViewingGuideFor(d)}
               />
             ))}
          </div>
        );
      case AppView.PLANNER:
        return <Planner selectedDrinks={selectedDrinks} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bond-black bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] text-gray-200 flex flex-col font-sans">
      
      {/* Visual Guide Modal */}
      {viewingGuideFor && (
        <VisualGuideModal 
          drink={viewingGuideFor} 
          onClose={() => setViewingGuideFor(null)} 
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-50 bg-bond-black/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 border-2 border-bond-gold rounded-full flex items-center justify-center">
                <span className="text-bond-gold font-serif font-bold text-lg">007</span>
             </div>
             <div>
               <h1 className="text-2xl font-serif text-white tracking-wider uppercase">Spectre <span className="text-bond-gold">&</span> Spirits</h1>
               <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em]">Holiday Dossier</p>
             </div>
          </div>

          <nav className="flex bg-gray-900 rounded-lg p-1 border border-gray-800">
            {[
              { id: AppView.MENU, label: 'Cocktail Menu' },
              { id: AppView.PLANNER, label: 'Logistics Planner' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCurrentView(tab.id)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded transition-all duration-300
                  ${currentView === tab.id 
                    ? 'bg-bond-gold text-black shadow-[0_0_10px_rgba(212,175,55,0.3)]' 
                    : 'text-gray-400 hover:text-white'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full pt-8 animate-fadeIn">
        {/* API Key Check (Simple visual warning for demo purposes, logic handled in service) */}
        {!process.env.API_KEY && (
           <div className="mx-4 mb-6 p-4 bg-red-900/30 border border-red-800 rounded text-center text-red-200 text-sm">
             <strong>Warning:</strong> MI6 connection lost. Please configure <code>process.env.API_KEY</code> to enable Q-Branch features.
           </div>
        )}

        <div className="mb-8 px-4">
           {currentView === AppView.MENU && (
             <div className="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
               <div>
                  <h2 className="text-xl font-serif text-bond-gold">Approved Libations</h2>
                  <p className="text-sm text-gray-500">Select drinks for the mission.</p>
               </div>
               <div className="text-right">
                  <span className="text-3xl font-serif text-white">{selectedDrinks.length}</span>
                  <span className="text-xs uppercase text-bond-silver ml-2">Selected</span>
               </div>
             </div>
           )}
        </div>

        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-900 bg-black/80 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-gray-600 text-xs">
          <p>© {new Date().getFullYear()} MI6 - For Eyes Only.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
             <span>Drink Responsibly</span>
             <span>•</span>
             <span>Shaken, Not Stirred</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;