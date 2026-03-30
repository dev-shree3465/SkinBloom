import { Activity, HelpCircle, Info } from 'lucide-react';

export const AnalysisSections = ({
  tagsToShow, isSafe, isWarning, setShowSafetyGuide,
  displayIngredients, hasMore, isExpanded, setIsExpanded, allIngredients
}) => (
  <div className="p-3.5 sm:p-5 overflow-y-auto no-scrollbar flex-1">
    {/* Safety Analysis Section */}
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-small font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
          <Activity size={12} /> Safety Analysis
        </h3>
        <button
          onClick={() => setShowSafetyGuide(true)}
          className="flex items-center gap-1 text-small font-black text-brand uppercase bg-brand/5 px-2 py-1 rounded-lg hover:bg-brand/10 transition-color cursor-pointer"
        >
          What's this <HelpCircle size={12} />
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tagsToShow.map((reason, i) => (
          <div key={i} className="animate-in fade-in slide-in-from-bottom-1 duration-300">
            <div className={`h-full px-3 py-2.5 rounded-2xl border flex items-center justify-center text-center shadow-sm
              ${isSafe ? 'bg-green-50/50 border-green-100 text-green-700' :
                isWarning ? 'bg-amber-50/50 border-amber-100 text-amber-700' :
                  'bg-red-50/50 border-red-100 text-red-700'}`}>
              <span className="text-small font-black uppercase tracking-tight leading-tight">{reason}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Ingredients Section */}
    <div className="mt-5">
      <h3 className="text-small font-black text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
        <span className="flex items-center gap-2"><Info size={12} /> Detected Ingredients</span>
      </h3>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {displayIngredients.map((ing, i) => (
          <div key={i} className="animate-in fade-in slide-in-from-bottom-1 duration-300">
            <div className="h-full px-3 py-2.5 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200/60 shadow-sm flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-slate-300 flex-shrink-0" />
              <span className="text-small font-bold text-slate-600 uppercase tracking-tight leading-tight">{ing}</span>
            </div>
          </div>
        ))}
        {hasMore && (
          <button onClick={() => setIsExpanded(!isExpanded)} className="animate-in fade-in duration-300">
            <div className="h-full px-4 py-2.5 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center">
              <span className="text-small font-black uppercase tracking-widest text-brand">
                {isExpanded ? 'Less' : `+ ${allIngredients.length - 6}`}
              </span>
            </div>
          </button>
        )}
      </div>
    </div>
  </div>
);