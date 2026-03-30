import { Calendar, ChevronRight, Sparkles, ShieldCheck, Zap, Activity } from 'lucide-react';
import { useState } from 'react';

export const AgeStep = ({ birthDate, setBirthDate, onSubmit, validateAndSetAge, ageMode }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [displayAge, setDisplayAge] = useState(null);

  const handleAgeCheck = (e) => {
    e.preventDefault();
    const age = validateAndSetAge(birthDate);

    if (age !== null) {
      setDisplayAge(age);
      setIsConfirming(true);
      setTimeout(() => onSubmit(), 4000);
    }
  };

  if (isConfirming) {
    return (
      <div className="py-6 text-center animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-50 text-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Sparkles size={40} className="animate-pulse" />
        </div>

        <p className="text-regular font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Calibration Complete</p>

        <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tight mb-4">
          Your age is <span className="text-brand">{displayAge}</span>
        </h2>

        {ageMode && (
          <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-2 duration-700 delay-300">
            <div className={`flex items-center justify-center gap-2 font-black uppercase text-[12px] mb-2 ${ageMode.color}`}>
              {ageMode.id === "ULTRA_SAFE" && <ShieldCheck size={16} />}
              {ageMode.id === "BALANCING" && <Zap size={16} />}
              {ageMode.id === "PREVENTION" && <Sparkles size={16} />}
              {ageMode.id === "REPAIR" && <Activity size={16} />}
              {ageMode.label}
            </div>
            <p className="text-info font-bold text-slate-500 leading-relaxed italic">
              "{ageMode.description}"
            </p>
          </div>
        )}

        <div className="mt-8 flex justify-center gap-1">
          <div className="w-2 h-2 bg-brand rounded-full animate-bounce [animation-delay:-0.3s]"></div>
          <div className="w-2 h-2 bg-brand rounded-full animate-bounce [animation-delay:-0.15s]"></div>
          <div className="w-2 h-2 bg-brand rounded-full animate-bounce"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center animate-in fade-in slide-in-from-bottom-4">
      <div className="w-16 h-16 bg-brand text-white rounded-2xl flex items-center justify-center mx-auto mb-6 border border-slate-100 shadow-sm">
        <Calendar size={32} />
      </div>
      <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight mb-2">When were you born?</h2>
      <p className="text-regular font-bold text-slate-400 mb-8 uppercase tracking-widest">To analyze your skin cycle</p>

      <form onSubmit={handleAgeCheck}>
        <input
          required
          type="date"
          max={new Date().toISOString().split("T")[0]}
          className="w-full bg-slate-50 rounded-xl min-[426px]:rounded-2xl py-2 min-[426px]:py-4 px-6 text-center text-lg min-[426px]:text-xl font-black mb-6 focus:ring-2 focus:ring-slate-900 outline-none transition-all uppercase"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
        <button
          disabled={!birthDate}
          className="w-full bg-slate-900 text-white rounded-xl min-[426px]:rounded-2xl py-4 font-black text-xs uppercase shadow-xl disabled:opacity-30 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          Confirm Birth Date <ChevronRight size={16} />
        </button>
      </form>
    </div>
  );
};