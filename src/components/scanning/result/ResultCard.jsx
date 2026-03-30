import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { GLOSSARY_DATA } from '../../../utils/mapping/glossary';
import { ResultHeader } from './ResultHeader';
import { AnalysisSections } from './AnalysisSections';

export const ResultCard = ({ result, onSave, onClose, isPreview = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showSafetyGuide, setShowSafetyGuide] = useState(false);

  if (!result) return null;

  const isSafe = result.status === 'GREEN';
  const isWarning = result.status === 'YELLOW';
  const reasons = result.reasons || [];
  const allIngredients = result.ingredients || [];
  const displayIngredients = isExpanded ? allIngredients : allIngredients.slice(0, 6);
  const hasMore = allIngredients.length > 6;
  const tagsToShow = reasons.length > 0 ? reasons : (isSafe ? ["Optimal for your skin type"] : ["Caution Advised"]);

  return (
    <div className="fixed inset-0 z-[110] flex flex-col sm:items-center sm:justify-center bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300 px-6 sm:px-0">
      <div className="relative w-full flex flex-col bg-white sm:w-[480px] sm:max-h-[85vh] sm:rounded-[3rem] sm:shadow-2xl h-[90vh] rounded-[2.5rem] my-auto overflow-hidden">

        <ResultHeader result={result} isSafe={isSafe} isWarning={isWarning} />

        <AnalysisSections
          tagsToShow={tagsToShow}
          isSafe={isSafe}
          isWarning={isWarning}
          setShowSafetyGuide={setShowSafetyGuide}
          displayIngredients={displayIngredients}
          hasMore={hasMore}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          allIngredients={allIngredients}
        />

        {/* Action Buttons */}
        <div className="p-6 pt-2 flex flex-row gap-3 flex-shrink-0 bg-white border-t border-slate-50">
          <button onClick={onClose} className={`rounded-2xl font-black uppercase text-regular transition-colors ${isPreview ? 'w-full px-6 py-4 text-white bg-slate-900' : 'flex-1 px-4 py-4 text-slate-400 bg-slate-50 hover:bg-slate-100'} cursor-pointer`}>
            {isPreview ? 'Close' : 'Discard'}
          </button>
          {!isPreview && (
            <button onClick={() => onSave(result)} className={`flex-1 px-4 py-4 rounded-2xl font-black text-white uppercase text-regular flex items-center justify-center gap-2 active:scale-95 transition-transform ${isSafe ? 'bg-green-600' : isWarning ? 'bg-amber-500' : 'bg-red-600'} cursor-pointer`}>
              <CheckCircle2 size={16} />
              <span className="sm:hidden">Save</span>
              <span className="hidden sm:inline">Save Analysis</span>
            </button>
          )}
        </div>

        {/* Glossary Overlay */}
        {showSafetyGuide && (
          <div className="absolute inset-0 z-[120] bg-white animate-in slide-in-from-bottom duration-300 flex flex-col">
            <div className="p-6 flex justify-between items-center">
              <h4 className="font-black uppercase text-sm italic tracking-tighter">Safety Glossary</h4>
              <button onClick={() => setShowSafetyGuide(false)} className="p-2 bg-slate-100 rounded-full"><X size={16} /></button>
            </div>
            <div className="p-6 pt-0 space-y-6 overflow-y-auto no-scrollbar">
              {tagsToShow.map((tag, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-[11px] font-black uppercase text-brand tracking-widest">{tag}</div>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed italic">"{GLOSSARY_DATA[tag] || "Definition coming soon."}"</p>
                </div>
              ))}
            </div>
            <div className="p-6 mt-auto">
              <button onClick={() => setShowSafetyGuide(false)} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-regular">Got it</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};