import { ShieldCheck, AlertCircle, Clock, Calendar } from 'lucide-react';
import { getDynamicExpiryLabel } from '../../../utils/scanning/scannerUtils';

export const ResultHeader = ({ result, isSafe, isWarning }) => {
  const dynamicExpiry = getDynamicExpiryLabel(result.expiry);
  return (
    <div className={`p-6 flex flex-col justify-center items-center flex-shrink-0 ${isSafe ? 'bg-green-50' : isWarning ? 'bg-amber-50' : 'bg-red-50'}`}>
      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center mx-auto shadow-xl ${isSafe ? 'bg-green-500' : isWarning ? 'bg-amber-500' : 'bg-red-500'}`}>
        {isSafe ? <ShieldCheck className="text-white w-[28px] h-[28px] sm:w-[30px] sm:h-[30px]" /> : <AlertCircle className="text-white w-[28px] h-[28px] sm:w-[30px] sm:h-[30px]" />}
      </div>
      <h2 className={`text-lg font-black uppercase mt-4 ${isSafe ? 'text-green-800' : isWarning ? 'text-amber-800' : 'text-red-800'}`}>
        {result.status} Analysis
      </h2>
      <p className="text-small font-bold opacity-60 mt-1 uppercase truncate px-4">{result.name} - "{result.applicationType === 'WASH_OFF' ? 'Wash-Off' : 'Leave-On'}"</p>
      <div className='flex items-center justify-center gap-1.5 mt-1.5 text-regular font-bold opacity-60 uppercase truncate px-4'>
        <Clock size={11} />
        <p className="text-small font-black uppercase tracking-wider italic">
          Scanned Time: {result.scannedTime || "00:00"}
        </p>
      </div>
      <div className='flex items-center justify-center gap-1.5 mt-1.5 text-regular font-bold opacity-60 uppercase truncate px-4'>
        <Calendar size={11} />
        <p className={`text-small font-black uppercase tracking-wider italic ${dynamicExpiry.includes('EXPIRED') ? 'text-red-500' : 'text-slate-700'}`}>
          Expiration: {dynamicExpiry}
        </p>
      </div>
    </div>
  )
};