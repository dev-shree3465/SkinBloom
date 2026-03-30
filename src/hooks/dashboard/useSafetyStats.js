import { useState, useEffect, useRef, useMemo } from 'react';

export const useSafetyStats = (analyzedProducts = [], skinProfile) => {
  const containerRef = useRef(null);
  const [chartWidth, setChartWidth] = useState(0);

  const stats = useMemo(() => {
    return (analyzedProducts || []).reduce((acc, p) => {
      const status = p.status?.toUpperCase();
      if (acc[status] !== undefined) {
        acc[status]++;
        acc.total++;
      }
      return acc;
    }, { GREEN: 0, YELLOW: 0, RED: 0, total: 0 });
  }, [analyzedProducts]);

  // Format data specifically for Recharts
  const chartData = useMemo(() => {
    if (stats.total > 0 && skinProfile) {
      return [
        { name: 'Safe', value: stats.GREEN, color: '#22c55e' },
        { name: 'Warning', value: stats.YELLOW, color: '#f59e0b' },
        { name: 'Risk', value: stats.RED, color: '#ef4444' }
      ].filter(item => item.value > 0);
    }
    return [{ name: 'Empty', value: 1, color: '#f1f5f9' }];
  }, [stats, skinProfile]);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setChartWidth(containerRef.current.offsetWidth);
      }
    };

    updateWidth();

    const timer = setTimeout(updateWidth, 100);

    window.addEventListener('resize', updateWidth);
    return () => {
      window.removeEventListener('resize', updateWidth);
      clearTimeout(timer);
    };
  }, [analyzedProducts]);

  return {
    containerRef,
    chartWidth,
    chartData,
    stats: {
      total: stats.total,
      safeCount: stats.GREEN,
      warningCount: stats.YELLOW,
      dangerCount: stats.RED,
      isUnknown: !skinProfile
    }
  };
};