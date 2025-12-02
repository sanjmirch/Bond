import React, { useState } from 'react';
import { Drink } from '../types';

interface RecipeCardProps {
  drink: Drink;
  isSelected: boolean;
  onToggle: (drink: Drink) => void;
  onViewGuide: (drink: Drink) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ drink, isSelected, onToggle, onViewGuide }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className={`relative h-[600px] w-full group perspective-1000`}>
      <div 
        className={`relative w-full h-full transition-all duration-700 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}
      >
        {/* Front Face */}
        <div className="absolute w-full h-full backface-hidden glass-panel rounded-xl overflow-hidden flex flex-col shadow-xl border border-gray-800 hover:border-bond-gold/50 transition-colors">
          <div className="h-1/2 overflow-hidden relative">
            <img 
              src={drink.imageUrl} 
              alt={drink.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent opacity-90" />
            
            <div className="absolute bottom-2 left-4 right-4">
              <h3 className="text-2xl font-serif text-bond-gold font-bold">{drink.name}</h3>
              <p className="text-xs text-bond-silver italic">{drink.film}</p>
            </div>
          </div>
          
          <div className="p-6 flex flex-col justify-between flex-grow">
            <p className="text-sm text-gray-300 leading-relaxed font-light">
              "{drink.description}"
            </p>
            
            <div className="space-y-3 mt-auto">
              <div className="flex justify-between items-center text-xs text-bond-gold uppercase tracking-widest border-t border-gray-800 pt-4">
                <span>Glass: {drink.glassware}</span>
              </div>
              
              <div className="flex flex-col gap-3">
                <div className="flex gap-2">
                   <button 
                    onClick={() => setIsFlipped(true)}
                    className="flex-1 py-3 px-4 border border-bond-gold text-bond-gold hover:bg-bond-gold hover:text-black transition-colors text-xs uppercase tracking-wider font-bold rounded"
                  >
                    View Intel
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggle(drink);
                    }}
                    className={`flex-1 py-3 px-4 border transition-colors text-xs uppercase tracking-wider font-bold rounded ${isSelected ? 'bg-bond-accent border-bond-accent text-white' : 'border-gray-600 text-gray-400 hover:border-gray-400'}`}
                  >
                    {isSelected ? 'Selected' : 'Select'}
                  </button>
                </div>
                
                <button
                  onClick={() => onViewGuide(drink)}
                  className="w-full py-3 flex items-center justify-center gap-2 text-xs text-bond-gold/80 hover:text-bond-gold hover:bg-bond-gold/10 border border-bond-gold/20 hover:border-bond-gold/50 transition-all rounded uppercase tracking-widest font-bold"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Visual Schematics
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Back Face */}
        <div className="absolute w-full h-full backface-hidden rotate-y-180 glass-panel rounded-xl overflow-hidden p-6 flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-serif text-bond-gold">{drink.name}</h3>
            </div>
            <button 
              onClick={() => setIsFlipped(false)}
              className="text-gray-500 hover:text-white p-2"
            >
              ✕
            </button>
          </div>

          <div className="overflow-y-auto pr-2 space-y-6 custom-scrollbar flex-grow">
            
            <div>
              <h4 className="text-xs uppercase tracking-widest text-bond-silver mb-2 border-b border-gray-700 pb-1">Ingredients</h4>
              <ul className="space-y-1">
                {drink.ingredients.map((ing, idx) => (
                  <li key={idx} className="text-sm text-gray-300 flex justify-between">
                    <span>{ing.name} {ing.isGarnish && <span className="text-xs text-bond-gold">(Garnish)</span>}</span>
                    <span className="font-mono text-gray-500">{ing.amount} {ing.unit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-widest text-bond-silver mb-2 border-b border-gray-700 pb-1">Procedure</h4>
              <ol className="space-y-2 list-decimal list-inside text-sm text-gray-300">
                {drink.instructions.map((step, idx) => (
                  <li key={idx} className="pl-1">{step}</li>
                ))}
              </ol>
            </div>
          </div>
          
           <div className="mt-4 pt-4 border-t border-gray-700">
             <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onToggle(drink);
                  setIsFlipped(false);
                }}
                className={`w-full py-2 px-4 transition-colors text-xs uppercase tracking-wider font-bold rounded ${isSelected ? 'bg-bond-accent text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}
              >
                {isSelected ? 'Remove from Menu' : 'Add to Menu'}
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};