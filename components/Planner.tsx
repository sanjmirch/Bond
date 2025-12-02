import React, { useState } from 'react';
import { Drink, ShoppingListResponse } from '../types';
import { generateShoppingList } from '../services/geminiService';

interface PlannerProps {
  selectedDrinks: Drink[];
}

export const Planner: React.FC<PlannerProps> = ({ selectedDrinks }) => {
  const [guests, setGuests] = useState<number>(10);
  const [budget, setBudget] = useState<number>(200);
  const [loading, setLoading] = useState(false);
  const [shoppingData, setShoppingData] = useState<ShoppingListResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (selectedDrinks.length === 0) {
      setError("Please select at least one drink from the Menu.");
      return;
    }
    
    setLoading(true);
    setError(null);
    setShoppingData(null);
    
    try {
      const data = await generateShoppingList(selectedDrinks, guests, budget);
      setShoppingData(data);
    } catch (err) {
      setError("Q-Branch is offline. Unable to generate manifest. check API Key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 animate-fadeIn">
      <div className="glass-panel p-8 rounded-xl border border-bond-gold/30">
        <h2 className="text-3xl font-serif text-bond-gold mb-2 text-center">Mission Logistics</h2>
        <p className="text-center text-gray-400 mb-8 font-light">Scale your operation for the holiday event.</p>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-start justify-center gap-8 mb-8 border-b border-gray-800 pb-8">
          
          {/* Guest Count Input */}
          <div className="w-full md:w-1/3">
            <label className="block text-xs uppercase tracking-widest text-bond-silver mb-2">
              Guest Count: <span className="text-bond-gold text-lg ml-2 font-serif">{guests}</span>
            </label>
            <input 
              type="range" 
              min="1" 
              max="30" 
              value={guests} 
              onChange={(e) => setGuests(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-bond-gold"
            />
            <div className="flex justify-between text-xs text-gray-600 mt-1">
              <span>1</span>
              <span>15</span>
              <span>30</span>
            </div>
          </div>

          {/* Budget Input */}
           <div className="w-full md:w-1/3">
            <label className="block text-xs uppercase tracking-widest text-bond-silver mb-2">
              Budget (GBP): <span className="text-bond-gold text-lg ml-2 font-serif">£{budget}</span>
            </label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-500">£</span>
              <input 
                type="number" 
                min="50" 
                max="5000"
                step="10"
                value={budget} 
                onChange={(e) => setBudget(parseInt(e.target.value))}
                className="w-full bg-black/50 border border-gray-700 rounded px-8 py-2 text-white focus:border-bond-gold focus:outline-none"
              />
            </div>
             <p className="text-[10px] text-gray-500 mt-2">Adjust for cost-effective recommendations.</p>
          </div>
          
          <div className="w-full md:w-1/3 text-center flex flex-col justify-end h-full">
             <p className="text-sm text-gray-400 mb-3">
               Active Menu: <span className="text-white">{selectedDrinks.length} Cocktails</span>
             </p>
             <button
              onClick={handleGenerate}
              disabled={loading}
              className={`w-full py-3 px-6 rounded font-bold text-sm uppercase tracking-widest transition-all
                ${loading 
                  ? 'bg-gray-800 text-gray-500 cursor-wait' 
                  : 'bg-bond-gold text-black hover:bg-white hover:shadow-[0_0_15px_rgba(212,175,55,0.5)]'
                }`}
             >
               {loading ? 'Decrypting...' : 'Generate Requisitions'}
             </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-900 text-red-400 text-center rounded mb-6 text-sm">
            {error}
          </div>
        )}

        {/* Results */}
        {shoppingData && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 animate-slideUp">
            {/* Shopping List */}
            <div className="bg-black/40 p-6 rounded border border-gray-800">
              <div className="mb-4">
                 <h3 className="text-xl font-serif text-bond-gold flex justify-between items-center">
                  <span>Supply Manifest</span>
                  <span className="text-sm font-sans text-white bg-gray-900 px-3 py-1 rounded border border-gray-700">{shoppingData.estimatedCost}</span>
                </h3>
                <p className={`text-xs mt-2 ${shoppingData.budgetAnalysis.toLowerCase().includes('over') ? 'text-red-400' : 'text-green-400'}`}>
                  {shoppingData.budgetAnalysis}
                </p>
              </div>
              
              <div className="space-y-6">
                {['Spirits', 'Mixers', 'Produce', 'Ice'].map(cat => {
                   const items = shoppingData.items.filter(i => 
                     i.category.toLowerCase().includes(cat.toLowerCase())
                   );
                   if (items.length === 0) return null;
                   
                   return (
                     <div key={cat}>
                       <h4 className="text-xs uppercase text-bond-silver border-b border-gray-800 pb-1 mb-2">{cat}</h4>
                       <ul className="space-y-3">
                         {items.map((item, idx) => (
                           <li key={idx} className="flex justify-between items-start text-sm group">
                             <div>
                               <div className="text-gray-200">{item.item}</div>
                               <div className="text-xs text-gray-500 italic">{item.notes}</div>
                             </div>
                             <div className="font-mono text-bond-goldlight whitespace-nowrap ml-2">{item.quantity}</div>
                           </li>
                         ))}
                       </ul>
                     </div>
                   );
                })}
              </div>
            </div>

            {/* Prep Tips & Budget Alternatives */}
            <div className="space-y-6">
              
               {/* Budget Alternatives */}
               {shoppingData.alternatives && shoppingData.alternatives.length > 0 && (
                 <div className="bg-bond-slate p-6 rounded border border-bond-gold/20">
                   <h3 className="text-lg font-serif text-bond-gold mb-3 flex items-center gap-2">
                     <span className="h-2 w-2 bg-bond-gold rounded-full animate-pulse"></span>
                     Cost-Effective Alternatives
                   </h3>
                   <ul className="space-y-3">
                     {shoppingData.alternatives.map((alt, idx) => (
                       <li key={idx} className="text-sm border-l-2 border-bond-gold/30 pl-3">
                         <div className="flex justify-between text-gray-300">
                           <span className="line-through text-gray-600">{alt.originalItem}</span>
                           <span className="text-green-400 font-mono">Save {alt.costSaving}</span>
                         </div>
                         <div className="text-white font-bold">{alt.alternativeItem}</div>
                         <p className="text-xs text-gray-500 italic mt-1">{alt.note}</p>
                       </li>
                     ))}
                   </ul>
                 </div>
               )}

              {/* Tips */}
              <div className="bg-black/40 p-6 rounded border border-gray-800">
                <h3 className="text-xl font-serif text-bond-gold mb-4">Field Agent Intel</h3>
                <ul className="space-y-4">
                  {shoppingData.prepTips.map((tip, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-gray-300">
                      <span className="text-bond-gold font-serif text-lg">{idx + 1}.</span>
                      <p className="leading-relaxed">{tip}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-4 border border-bond-gold/20 bg-bond-gold/5 rounded text-center">
                  <h4 className="text-bond-gold font-serif mb-2">Standard Operating Procedure</h4>
                  <p className="text-xs text-gray-400 italic">
                    "Ensure all glassware is polished. Presentation is half the battle, 007."
                  </p>
                </div>
              </div>
              
            </div>
          </div>
        )}
      </div>
    </div>
  );
};