import { Mail, Phone, Settings, Info } from 'lucide-react';
import { useState } from 'react';
import { ExplanationModal } from '../modals/ExplanationModal';
import { getAgeModeReasoning } from '../../utils/mapping/reasoningMapper.js';

export const UserIdentityCard = ({ user, profileData, onSettingsClick }) => {
  const { displayName, displayAge, userId, displayEmail, displayPhone, isLoggedIn, ageMode } = profileData;
  const [showAgeModal, setShowAgeModal] = useState(false);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-slate-100 overflow-hidden relative">
      <div className="flex flex-row items-center gap-4 sm:gap-6 relative z-10">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-brand rounded-full flex items-center justify-center shadow-xl shadow-brand/20 border-4 border-white shrink-0">
          <span className="text-3xl text-white font-black uppercase">
            {user?.name ? user.name.charAt(0) : 'G'}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="text-xl sm:text-3xl capitalize font-black text-slate-800 tracking-tighter italic truncate">
            {displayName}
          </h2>

          <div className="flex flex-wrap items-center gap-2 mt-1 sm:mt-2">
            <span className="bg-brand text-white text-tiny font-black px-2 sm:px-3 py-1 rounded-full uppercase tracking-widest">
              Age: {displayAge}
            </span>

            <span className="bg-slate-100 text-slate-600 text-tiny font-black px-2 sm:px-3 py-1 rounded-full uppercase tracking-widest">
              ID: {userId}
            </span>

            {ageMode && (
              <button
                onClick={() => setShowAgeModal(true)}
                className={`flex items-center gap-1 bg-slate-100 ${ageMode.color} text-tiny font-black px-2 sm:px-3 py-1 rounded-full uppercase tracking-widest border border-slate-200 active:scale-95 transition-transform`}
              >
                {ageMode.label}
                <Info size={10} />
              </button>
            )}

          </div>
        </div>

        {isLoggedIn && (
          <button
            onClick={onSettingsClick}
            className="p-2 bg-slate-50 text-slate-400 absolute top-0 right-0 rounded-2xl hover:bg-brand/10 hover:text-brand transition-all active:scale-90 shrink-0"
            title="Settings"
          >
            <Settings size={20} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6 sm:mt-8">
        <ContactItem icon={<Mail size={16} />} text={displayEmail} />
        <ContactItem icon={<Phone size={16} />} text={displayPhone} />
      </div>

      <ExplanationModal
        isOpen={showAgeModal}
        onClose={() => setShowAgeModal(false)}
        title="Why this Mode?"
        description={getAgeModeReasoning(ageMode, displayAge)}
        textColor={ageMode?.color}
      />
    </div>
  );
};

const ContactItem = ({ icon, text }) => (
  <div className="p-3 sm:p-4 bg-slate-50 rounded-xl sm:rounded-2xl flex items-center gap-3 border border-slate-100 min-w-0">
    <div className="text-brand shrink-0">{icon}</div>
    <span className="text-info font-bold text-slate-600 truncate">{text}</span>
  </div>
);