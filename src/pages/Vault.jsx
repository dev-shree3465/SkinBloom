import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ProductTable } from '../components/vault/ProductTable';
import { VaultHeader } from '../components/vault/VaultHeader';
import { useVault } from '../hooks/vault/useVault';
import { ResultCard } from '../components/scanning/result/ResultCard';

export const Vault = ({ core }) => {
  const [viewProduct, setViewProduct] = useState(null);

  const {
    searchQuery, setSearchQuery,
    statusFilter, setStatusFilter,
    sortOrder, setSortOrder,
    filteredProducts
  } = useVault(core);

  const { scannedProducts, setDeleteConfirm } = core;

  return (
    <div className="max-w-4xl mx-auto pt-0 animate-in fade-in slide-in-from-bottom-4 duration-700">

      {/* Detail View Modal Overlay */}
      {viewProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="w-full max-w-lg">
            <ResultCard
              result={viewProduct}
              onClose={() => setViewProduct(null)}
              isPreview={true}
            />
          </div>
        </div>
      )}

      <VaultHeader
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        statusFilter={statusFilter} setStatusFilter={setStatusFilter}
        sortOrder={sortOrder} setSortOrder={setSortOrder}
      />

      {scannedProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[4rem] border-4 border-dashed border-slate-50 animate-in fade-in zoom-in-95">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
            <ShieldCheck size={40} className="text-slate-400" />
          </div>
          <p className="text-slate-500 font-black uppercase text-xs tracking-[0.3em] mt-4">Your Vault is empty</p>
        </div>
      ) : (
        <>
          {filteredProducts.length > 0 ? (
            <ProductTable
              products={filteredProducts}
              skinType={core.skinProfile?.type}
              onView={(product) => setViewProduct(product)}
              onDelete={(idx) => {
                const targetProduct = filteredProducts[idx];
                const actualIndex = scannedProducts.findIndex(p => p.date === targetProduct.date);
                setDeleteConfirm({ idx: actualIndex, name: targetProduct.name });
              }}
            />
          ) : (
            <div className="text-center py-24 animate-in fade-in zoom-in-95">
              <p className="font-black uppercase tracking-[0.2em] text-slate-400 text-regular">
                No products match your search or filters
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
};