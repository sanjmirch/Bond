import React from 'react';
import { Drink } from '../types';

interface VisualGuideModalProps {
  drink: Drink;
  onClose: () => void;
}

export const VisualGuideModal: React.FC<VisualGuideModalProps> = ({ drink, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-4xl max-h-[90vh] glass-panel rounded-xl overflow-hidden flex flex-col shadow-[0_0_50px_rgba(212,175,55,0.1)] border border-bond-gold/30">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-800 bg-black/50">
          <div>
            <h2 className="text-2xl font-serif text-bond-gold uppercase tracking-wider">
              Schematic: {drink.name}
            </h2>
            <p className="text-xs text-bond-silver font-mono mt-1">
              REF: {drink.id.toUpperCase()} // CLASS: CLASSIFIED
            </p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors p-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-8 custom-scrollbar bg-black/40">
          
          {drink.instructions.map((step, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-6 items-center md:items-start group">
              
              {/* Image Area */}
              <div className="w-full md:w-1/3 aspect-video bg-gray-900 rounded border border-gray-800 overflow-hidden relative">
                {drink.stepImages && drink.stepImages[idx] ? (
                  <img 
                    src={drink.stepImages[idx]} 
                    alt={`Step ${idx + 1}`}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-700 font-mono text-xs">
                    [NO VISUAL DATA]
                  </div>
                )}
                <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 text-[10px] text-bond-gold border border-bond-gold/20">
                  FIG. {idx + 1}
                </div>
              </div>

              {/* Text Area */}
              <div className="w-full md:w-2/3 flex gap-4">
                <div className="flex-shrink-0 h-8 w-8 rounded-full border border-bond-gold text-bond-gold flex items-center justify-center font-serif text-sm bg-bond-gold/5 mt-1">
                  {idx + 1}
                </div>
                <p className="text-gray-300 leading-relaxed font-light text-lg pt-1">
                  {step}
                </p>
              </div>
            </div>
          ))}

          {/* Footer Note */}
          <div className="mt-12 p-4 border border-bond-gold/20 bg-bond-gold/5 rounded text-center">
             <p className="text-xs text-bond-silver uppercase tracking-widest">
               End of Sequence // Verify Quality Before Serving
             </p>
          </div>
        </div>

      </div>
    </div>
  );
};
