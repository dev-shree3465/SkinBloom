import { SafetyChart } from '../components/dashboard/SafetyChart';
import { ProductTable } from '../components/vault/ProductTable';
import { ResultCard } from '../components/scanning/result/ResultCard';
import { PlusCircle, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { TwoFAAlert } from '../components/modals/TwoFAAlert';
import { useVault } from '../hooks/vault/useVault';

export const Dashboard = ({ core }) => {
  const { user, skinProfile, setActiveTab, setShowAuthModal, setDeleteConfirm, setOtpPurpose, notify, setIsPopupActive } = core;

  const { filteredProducts } = useVault(core);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [dismissAlert, setDismissAlert] = useState(false);

  const handleProtectedAction = (e, callback) => {
    if (!user) {
      e.stopPropagation();
      setShowAuthModal(true);
    } else if (callback) {
      callback();
    }
  };

  const handleEnable2FA = () => {
    notify("Security verification required...", "info");
    if (setOtpPurpose) setOtpPurpose("2FA_TOGGLE");
    setShowAuthModal(true);
  };

  return (
    <div className="space-y-6 smmt-5 animate-in fade-in duration-500">

      {selectedProduct && (
        <ResultCard
          result={selectedProduct}
          isPreview={true}
          onClose={() => {
            setSelectedProduct(null);
            setIsPopupActive(false);
          }}
        />
      )}
      {/* 2FA SECURITY ALERT */}
      {!dismissAlert && (
        <TwoFAAlert
          user={user}
          onDismiss={() => setDismissAlert(true)}
          onEnable={handleEnable2FA}
        />
      )}

      <div className="max-w-6xl mx-auto sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-x-20 items-start">
          {/* Safety Chart */}
          <div className="w-full lg:w-[40%] xl:w-[35%]" onClick={(e) => handleProtectedAction(e)}>
            <div className={!user ? "pointer-events-none opacity-60 grayscale blur-[1px]" : ""}>
              <SafetyChart
                products={filteredProducts}
                skinType={skinProfile?.type}
                onNavigate={() => setActiveTab('VAULT')}
              />
            </div>
          </div>

          {/* Recent Scans */}
          <div className="w-full lg:w-[55%] pb-7" onClick={(e) => handleProtectedAction(e)}>
            <div className={!user ? "pointer-events-none opacity-60 grayscale blur-[1px]" : ""}>

              <div className="flex items-center justify-between px-6 mb-4">
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter italic">
                  Recent Scans
                  {filteredProducts.length > 0 && (
                    <span className='ml-2 text-regular text-slate-400 normal-case font-medium'>
                      (Last 3 Scans)
                    </span>
                  )}
                </h3>

                {filteredProducts.length > 0 && (
                  <button
                    onClick={(e) => handleProtectedAction(e, () => setActiveTab('VAULT'))}
                    className="p-2 hover:bg-slate-50 rounded-full transition-colors group"
                  >
                    <ChevronRight size={20} className="text-slate-400 group-hover:text-brand transition-colors" />
                  </button>
                )}
              </div>

              {filteredProducts.length > 0 ? (
                <ProductTable
                  products={filteredProducts.slice(0, 3)}
                  skinType={skinProfile?.type}
                  onDelete={(idx) => setDeleteConfirm({ idx, name: filteredProducts[idx].name })}
                  onView={(product) => {
                    setSelectedProduct(product);
                    setIsPopupActive(true);
                  }}
                  showTitle={false}
                  onNavigate={() => setActiveTab('VAULT')}
                />
              ) : (
                <button
                  onClick={(e) => handleProtectedAction(e, () => setActiveTab('SCAN'))}
                  className="w-full py-12 bg-white border-2 border-dashed border-slate-100 rounded-[2.5rem] flex flex-col items-center justify-center gap-3 group hover:border-brand/20 transition-colors"
                >
                  <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:bg-brand/10 group-hover:text-brand transition-colors">
                    <PlusCircle size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-regular font-black uppercase tracking-widest text-slate-400">No scans yet</p>
                    <p className="text-small font-bold uppercase text-slate-400 italic">Tap to start scanning</p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};