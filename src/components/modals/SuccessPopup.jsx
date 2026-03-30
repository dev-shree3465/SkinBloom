import { Sparkles, AlertCircle } from 'lucide-react';

export const SuccessPopup = ({ isOpen, skinProfile }) => {
  if (!isOpen) return null;

  const finalType = skinProfile?.type || "Analyzing...";
  const conditions = skinProfile?.conditions || {};

  const activeConditions = Object.entries(conditions)
    .filter(([, value]) => value === true)
    .map(([key]) => key.replace('is', ''));

  return (
    <div className="fixed inset-0 z-[500] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white w-full max-w-xs rounded-[2.5rem] p-8 text-center animate-in zoom-in duration-300 shadow-2xl border-4 border-brand/20">
        <div className="w-20 h-20 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Sparkles size={40} className="animate-bounce" />
        </div>

        <h2 className="text-xl font-black uppercase tracking-tight text-slate-800 leading-tight">
          Profile Complete!
        </h2>

        <div className="mt-4 p-4 bg-brand/5 border border-brand/20 rounded-2xl">
          <p className="text-regular font-black uppercase tracking-[0.1em] text-slate-400 mb-1">
            Your Calibrated Type:
          </p>

          <p className="text-2xl font-black text-brand uppercase tracking-tighter leading-tight">
            {finalType}
          </p>

          {activeConditions.length > 0 && (
            <div className="mt-3 pt-3 border-t border-brand/10 flex flex-wrap justify-center gap-1">
              {activeConditions.map((cond) => (
                <span key={cond} className="px-2 py-0.5 bg-brand/10 text-brand text-[8px] font-black uppercase rounded-md tracking-widest">
                  {cond}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 p-3 bg-slate-50 rounded-xl flex items-start gap-2 text-left">
          <AlertCircle size={12} className="text-slate-400 flex-shrink-0 mt-0.5" />
          <p className="text-small font-medium leading-relaxed text-slate-500 italic">
            Note: If you are unsure about your skin type or have persistent concerns, please consult a dermatologist for professional advice.
          </p>
        </div>

        <p className="text-regular font-bold text-slate-400 mt-6 uppercase tracking-[0.2em]">
          Finalizing your dashboard...
        </p>
      </div>
    </div>
  );
};