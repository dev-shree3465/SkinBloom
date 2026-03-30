import { AlertTriangle } from 'lucide-react';

export const ExpiryDetails = ({ knowExpiry, setKnowExpiry, manualDate, setManualDate, setScanStep, resetScanner }) => {
  return (
    <div className="bg-white p-4 sm:p-5 rounded-3xl shadow-sm animate-in zoom-in-95">
      <h2 className="text-md sm:text-lg font-black mb-1 text-slate-800 uppercase tracking-tighter italic">
        Know Expiry Date?
      </h2>
      <p className="text-tiny font-bold text-slate-400 uppercase tracking-wide mb-6">Check the bottle for a date</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <button onClick={() => setKnowExpiry('YES')}
          className={`p-3 sm:p-3.5 rounded-2xl border-2 font-black uppercase text-small transition-all ${knowExpiry === 'YES' ? 'border-green-500 bg-green-500/5 text-green-500' : 'border-slate-50 text-slate-400'}`}>
          Yes, I Have It
        </button>

        <button onClick={() => setKnowExpiry('NO')}
          className={`p-3 sm:p-3.5 rounded-2xl border-2 font-black uppercase text-small transition-all ${knowExpiry === 'NO' ? 'border-red-500 bg-red-50 text-red-500' : 'border-slate-50 text-slate-400'}`}>
          No, Not Sure
        </button>
      </div>

      {/* Dynamic Content Area */}
      <div className="flex flex-col justify-start">
        {knowExpiry === 'YES' && (
          <div className="animate-in slide-in-from-top-2 w-full">
            <input
              type="date"
              className="w-full p-3 bg-slate-100 rounded-xl font-black mb-4 outline-none focus:ring-2 focus:ring-brand transition-all uppercase"
              value={manualDate}
              onChange={(e) => setManualDate(e.target.value)}
            />
            <div className="grid grid-cols-2 gap-4 mb-1">
              <button
                disabled={!manualDate}
                onClick={() => setScanStep('METHOD_SELECT')}
                className="p-2 sm:p-2.5 rounded-xl border-2 border-slate-900 font-black uppercase text-small bg-slate-900 text-white tracking-widest disabled:opacity-30 transition-all">
                <span className="sm:hidden">Continue</span>
                <span className="hidden sm:block">Continue Scan</span>
              </button>

              <button
                onClick={resetScanner}
                className={`p-2 sm:p-2.5 rounded-xl border-2 font-black uppercase text-small transition-all tracking-widest  duration-300 ${knowExpiry === 'YES' && 'border-red-500 bg-red-50 text-red-500'}`}>
                <span className="sm:hidden">Cancel</span>
                <span className="hidden sm:block">Cancel Analysis</span>
              </button>
            </div>
          </div>
        )}

        {knowExpiry === 'NO' && (
          <div className="p-4 sm:p-6 bg-red-50 rounded-2xl sm:rounded-3xl animate-in slide-in-from-top-2 w-full flex flex-col gap-4">
            <div className="flex items-center gap-4 text-red-600">
              <AlertTriangle className="w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] shrink-0" />
              <p className="text-[9px] sm:text-[11px] font-black uppercase leading-relaxed tracking-wider">
                Disclaimer: We cannot verify the expiration. Please use this product with caution.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setScanStep('METHOD_SELECT')}
                className="p-2 sm:p-2.5 border-2 border-red-500 text-small bg-red-500 text-white rounded-xl font-black text-xs uppercase tracking-widest">
                <span className="sm:hidden">Proceed</span>
                <span className="hidden sm:block">Yes, Proceed</span>
              </button>

              <button
                onClick={resetScanner}
                className={`p-2 sm:p-2.5 rounded-xl border-2 font-black uppercase text-small transition-all tracking-widest  duration-300 ${knowExpiry === 'NO' && 'border-green-500 bg-green-50 text-green-500'}`}>
                <span className="sm:hidden">Cancel</span>
                <span className="hidden sm:block">Cancel Analysis</span>
              </button>
            </div>

          </div>
        )}
      </div>
    </div>
  );
};