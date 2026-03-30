import { Trash2, Calendar, AlertCircle, ShieldCheck, Info } from 'lucide-react';

export const ProductTable = ({ products, onDelete, onView }) => {
  if (products.length === 0) return null;

  return (
    <div className="grid gap-4">
      {products.map((p, idx) => {
        const currentStatus = p.status;
        const isGreen = currentStatus === 'GREEN';
        const isYellow = currentStatus === 'YELLOW';

        const iconClass = "w-[16px] h-[16px] sm:w-[18px] sm:h-[18px]";

        return (
          <div key={p.id || p.date || idx} className="bg-white border border-slate-100 p-2.5 sm:p-3 rounded-2xl sm:rounded-3xl flex items-center justify-between hover:shadow-xl transition-all group">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`p-2 sm:p-3 rounded-xl sm:rounded-2xl flex-shrink-0 flex items-center justify-center 
                ${isGreen ? 'bg-green-50 text-green-600' : isYellow ? 'bg-amber-50 text-amber-500' : 'bg-red-50 text-red-500'}`}
              >
                {isGreen ? <ShieldCheck className={iconClass} /> : <AlertCircle className={iconClass} />}
              </div>

              <div className="flex flex-col min-w-0">
                <h4 className="font-black text-slate-800 text-[11px] uppercase leading-tight truncate">
                  {p.name} <br />
                </h4>
                <div className="flex items-center gap-2 mt-1.5">
                  <div className='flex items-center gap-1 text-slate-400'>
                    <Calendar size={10} className="opacity-70" />
                    <p className="text-tiny font-black uppercase tracking-wider italic">
                      {p.expiryLabel || p.expiry}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => onView(p)}
                className="p-2 sm:p-3 bg-slate-50 text-slate-400 rounded-xl sm:rounded-2xl hover:bg-brand/10 hover:text-brand transition-colors cursor-pointer"
                title="View Details"
              >
                <Info className={iconClass} />
              </button>
              <button
                onClick={() => onDelete(idx)}
                className="p-2 sm:p-3 bg-red-50 text-red-500 rounded-xl sm:rounded-2xl hover:bg-red-400 hover:text-white transition-all cursor-pointer"
                title="Remove Product"
              >
                <Trash2 className={iconClass} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};