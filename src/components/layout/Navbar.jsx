import { ShieldCheck, LogIn } from 'lucide-react';
import { NotificationBell } from './NotificationBell';

export const Navbar = ({ user, activeTab, setActiveTab, onLoginClick, scannedProducts = [] }) => {
  return (
    <header className="fixed top-0 left-0 w-full bg-white backdrop-blur-md border-b border-slate-200 z-100">
      <div className="max-w-7xl mx-auto px-6 h-14 md:h-16 flex items-center justify-between">

        {/* Logo Section */}
        <div className="flex items-center gap-2"
          onClick={() => setActiveTab('DASHBOARD')} >
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-brand rounded-lg flex items-center justify-center">
            <ShieldCheck className="text-white w-[20px] h-[20px] sm:w-[22px] sm:h-[22px]" />
          </div>
          <span className="font-black text-md md:text-lg tracking-tighter text-slate-800 uppercase">
            SKINBLOOM
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {['DASHBOARD', 'SCAN', 'VAULT', 'PROFILE'].map((id) => (
            <button
              key={id}
              onClick={() => (id === 'DASHBOARD' || user) ? setActiveTab(id) : onLoginClick()}
              className={`px-4 py-2 rounded-2xl text-small font-black uppercase tracking-widest transition-all ${activeTab === id ? 'bg-brand/20 text-brand' : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              {id}
            </button>
          ))}
        </nav>

        {/* Auth Section */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-4">
              {/* Notification Bell Component */}
              <NotificationBell
                user={user}
                scannedProducts={scannedProducts}
                setActiveTab={setActiveTab}
              />

              <button onClick={() => setActiveTab('PROFILE')} className="relative">
                <div className="w-7 h-7 md:w-10 md:h-10 mr-1 bg-brand/10 rounded-full flex items-center justify-center border border-brand/20">
                  <span className="text-base font-black text-brand uppercase">
                    {user.name?.charAt(0)}
                  </span>
                </div>
              </button>
            </div>
          ) : (
            <button
              onClick={onLoginClick}
              className="flex items-center gap-2 px-3 py-2 md:px-4 bg-slate-900 text-white rounded-xl text-regular font-black uppercase tracking-widest shadow-md active:scale-95 transition-all"
            >
              <LogIn size={14} />
              <span className="hidden md:inline text-regular">Login / Signup</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};