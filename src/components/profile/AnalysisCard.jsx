import { ShieldCheck, HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { getUnifiedReasoning } from '../../utils/mapping/reasoningMapper';
import { ExplanationModal } from '../modals/ExplanationModal';

export const AnalysisCard = ({ displaySkinType, activeConditions = [], core }) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const userAnswers = core?.skinProfile?.answers || [];

  const unifiedReason = (userAnswers.length > 0)
    ? getUnifiedReasoning(userAnswers, displaySkinType, core?.skinProfile?.conditions || {})
    : "Processing your skin report...";

  return (
    <div className="relative">
      <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-brand w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]" />
          <h3 className="font-black text-sm sm:text-base text-slate-800 uppercase tracking-tight">
            Skin Analysis
          </h3>
        </div>

        <div className="relative flex items-center justify-center w-8.5 h-8.5">
          <div className="absolute inset-0 border-4 border-dashed border-brand rounded-full animate-[spin_8s_linear_infinite]" />
          <button
            onClick={() => setShowExplanation(true)}
            className="relative z-10 flex items-center justify-center w-8 h-8 bg-white rounded-full text-brand hover:scale-110 transition-transform"
            title="Why this skin type?"
          >
            <HelpCircle className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]" />
          </button>
        </div>
      </div>
        <div className="p-4 sm:p-8 bg-brand/5 border-2 border-dashed border-brand/20 rounded-[1.5rem] sm:rounded-4xl text-center">
          <div className="mb-2 sm:mb-6">
            <p className="text-regular font-black text-brand/50 uppercase tracking-[2.5px] mb-1 sm:mb-2">
              Calibrated Skin Type
            </p>
            <p className="text-lg sm:text-2xl lg:text-3xl font-black text-brand tracking-tighter uppercase">
              {displaySkinType || "Scanning..."}
            </p>
          </div>
          <div className='border-brand/50 border-t sm:mx-5' />
          {activeConditions.length > 0 && (
            <div className="pt-3 sm:pt-6 border-brand/30">
              <p className="text-regular font-black text-brand/50 uppercase tracking-[2px] mb-1.5 sm:mb-2.5">
                Your Skin Condition
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {activeConditions.map((cond, idx) => (
                  <span key={cond} className="text-regular font-black text-brand uppercase">
                    {cond}{idx !== activeConditions.length - 1 ? "," : ""}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <ExplanationModal
        isOpen={showExplanation}
        onClose={() => setShowExplanation(false)}
        title="Why this skin type?"
        description={unifiedReason}
      />
    </div>
  );
};