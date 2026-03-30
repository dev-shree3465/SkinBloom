import { useMemo, useState, useEffect } from 'react';
import { getLiveStatus } from '../../utils/engine/safetyEngine';
import { parseExpiryDate, getDynamicExpiryLabel } from '../../utils/scanning/scannerUtils';

export const useVault = (core = {}) => {
  const { scannedProducts = [], skinProfile, getDynamicAge } = core;

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("LATEST");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const currentAge = getDynamicAge();

  const analyzedProducts = useMemo(() => {
    const profileForAnalysis = { ...skinProfile, age: currentAge };

    return scannedProducts.map(p => {
      const liveSafety = getLiveStatus(p, profileForAnalysis);

      const dynamicExpiry = getDynamicExpiryLabel(p.expiry);

      return {
        ...p,
        status: liveSafety.status,
        reasons: liveSafety.reasons,
        expiryLabel: dynamicExpiry
      };
    });

  }, [scannedProducts, skinProfile, currentAge]);

  // Debounce for search
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedQuery(searchQuery), 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // FILTER & SORT
  const filteredProducts = useMemo(() => {
    return analyzedProducts
      .filter((p) => {
        const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
        const matchesSearch = p.name?.toLowerCase().includes(debouncedQuery.toLowerCase());
        return matchesStatus && matchesSearch;
      })
      .sort((a, b) => {
        if (sortOrder === "LATEST") {
          return new Date(b.date || 0) - new Date(a.date || 0);
        }
        if (sortOrder === "EXPIRY") {
          const dateA = parseExpiryDate(a.expiry);
          const dateB = parseExpiryDate(b.expiry);

          if (!dateA && !dateB) return 0;
          if (!dateA) return 1;
          if (!dateB) return -1;
          return dateA.getTime() - dateB.getTime();
        }
        return 0;
      });
  }, [analyzedProducts, debouncedQuery, statusFilter, sortOrder]);

  return {
    searchQuery, setSearchQuery,
    statusFilter, setStatusFilter,
    sortOrder, setSortOrder,
    filteredProducts
  };
};