import { ScanLine, RefreshCcw, ChevronRight, Camera, Image as ImageIcon } from 'lucide-react';

export const ScannerSteps = ({ scanStep, setScanStep, setScanMethod, skinType, activeConditions = [] }) => {

  if (scanStep === 'CHOICE') {
    return (
      <div className="space-y-3 sm:space-y-4 animate-in fade-in px-2 sm:px-0">
        <div className="bg-brand/5 p-3 sm:p-3.5 text-center rounded-3xl mb-4 sm:mb-6 border border-brand/10">
          <h1 className="text-lg sm:text-xl font-black text-slate-800 uppercase italic">Scan Station</h1>
          <div className="flex flex-wrap justify-center items-center text-small font-bold text-slate-500 mt-1 uppercase tracking-wider leading-relaxed">
            <div className='mr-1'>Current Protocol: {typeof skinType === 'object' ? skinType.skinType : skinType} Skin +</div>
            {activeConditions && activeConditions.length > 0 && (
              <span>
                {activeConditions.map((cond, idx) => (
                  <span key={cond} className="text-small font-bold uppercase">
                    {cond}{idx !== activeConditions.length - 1 ? ", " : ""}
                  </span>
                ))}
              </span>
            )}
          </div>
        </div>

        <button onClick={() => setScanStep('METHOD_SELECT')}
          className="w-full p-4 bg-white border-2 border-slate-300 rounded-3xl flex items-center justify-between hover:border-brand transition-all group"
        >
          <div className="flex items-center gap-5">
            <div className="w-12 h-12 sm:w-13 sm:h-13 bg-brand/10 rounded-xl flex items-center justify-center text-brand group-hover:rotate-12 transition-transform shrink-0">
              <ScanLine className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="text-left">
              <h3 className="text-sm sm:text-base font-black uppercase tracking-tighter leading-none">Full Analysis</h3>
              <p className="text-tiny text-slate-400 font-black uppercase tracking-widest mt-1">Ingredients + Expiry</p>
            </div>
          </div>
          <ChevronRight className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-slate-300" />
        </button>

        <button onClick={() => setScanStep('QUICK_LOG_DATE')}
          className="w-full p-4 bg-white border-2 border-slate-300 rounded-3xl flex items-center justify-between hover:border-brand transition-all group"
        >
          <div className="flex items-center gap-3 sm:gap-5">
            <div className="w-12 h-12 sm:w-13 sm:h-13 bg-orange-50 rounded-xl flex items-center justify-center text-orange-500 group-hover:rotate-12 transition-transform shrink-0">
              <RefreshCcw className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div className="text-left">
              <h3 className="text-sm sm:text-base font-black uppercase tracking-tighter leading-none">Quick Log</h3>
              <p className="text-tiny text-slate-400 font-black uppercase tracking-widest mt-1">Manual Expiry Check</p>
            </div>
          </div>
          <ChevronRight className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] text-slate-300" />
        </button>
      </div>
    );
  }

  if (scanStep === 'METHOD_SELECT') {
    return (
      <div className="space-y-3 animate-in zoom-in-95 bg-white p-6 sm:p-8 rounded-3xl sm:rounded-[3rem] mx-2">
        <h2 className="text-center mb-4 text-[1rem] sm:text-xl font-black text-slate-800 uppercase tracking-tighter italic">Choose Method</h2>


        <button
          onClick={() => { setScanMethod('CAMERA'); setScanStep('SCAN_START'); }}
          className="w-full p-4 sm:p-6 bg-white border-2 border-slate-300 rounded-2xl sm:rounded-3xl flex items-center gap-4 text-slate-600 hover:border-brand transition-all">
          <Camera className='text-brand w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]' />
          <span className="font-black uppercase text-regular tracking-widest">
            Camera Capture
          </span>
        </button>

        <button onClick={() => { setScanMethod('UPLOAD'); setScanStep('SCAN_START'); }} className="w-full p-4 sm:p-6 bg-white border-2 border-slate-300 rounded-2xl sm:rounded-3xl flex items-center gap-4 text-slate-600 hover:border-brand transition-all">
          <ImageIcon className='text-brand w-[18px] h-[18px] sm:w-[20px] sm:h-[20px]' />
          <span className="font-black uppercase text-regular tracking-widest">
            Gallery Upload
          </span>
        </button>

        <button onClick={() => setScanStep('CHOICE')} className="w-full mt-2 text-small font-black text-slate-500 tracking-widest">BACK</button>
      </div>
    );
  }

  return null;
};