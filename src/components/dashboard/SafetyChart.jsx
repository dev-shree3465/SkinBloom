import { PieChart, Pie, Cell } from 'recharts';
import { useSafetyStats } from '../../hooks/dashboard/useSafetyStats';
import { ChartLegend } from './ChartLegend';
import { HelpCircle, X } from 'lucide-react';
import { useState } from 'react';

export const SafetyChart = ({ products = [], skinType, onNavigate }) => {
  const { containerRef, chartWidth, chartData, stats } = useSafetyStats(products, skinType);
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="bg-white p-2 sm:p-6 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center justify-center relative overflow-hidden animate-in fade-in duration-700">
      {showInfo && (
        <div
          className="fixed inset-0 z-20 cursor-default"
          onClick={() => setShowInfo(false)}
        />
      )}

      {/* Header */}
      <div className="absolute top-4 left-0 right-0 px-8 flex justify-between items-center z-30">
        <h3 className="text-[13px] sm:text-sm font-black text-slate-500 uppercase tracking-[0.3em]">
          Safety Index
        </h3>

        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 text-slate-300 hover:text-brand transition-colors cursor-pointer relative z-40"
        >
          {showInfo ? <X size={20} /> : <HelpCircle size={20} />}
        </button>
      </div>
      
      {showInfo && (
        <div className="bg-white border border-slate-100 p-4 rounded-2xl sm:rounded-3xl shadow-2xl absolute right-6 top-14 w-[240px] sm:w-[280px] z-40 animate-in slide-in-from-top-2 fade-in duration-300">
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
              <p className="text-[10px] font-black text-slate-800  tracking-widest leading-relaxed">
                <span className="text-green-600">Green:</span> Safe & perfect for your current age and skin cycle.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 shrink-0" />
              <p className="text-[10px] font-black text-slate-800  tracking-widest leading-relaxed">
                <span className="text-amber-600">Amber:</span> Contains Strong Ingredients. Not risky, but use with care.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
              <p className="text-[10px] font-black text-slate-800  tracking-widest leading-relaxed">
                <span className="text-red-500">Red:</span> Too harsh for your age. Risk of damaging your skin cycle.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Chart Section */}
      <div ref={containerRef} className="h-64 w-full relative mt-6 sm:mt-4 flex items-center justify-center">
        {chartWidth > 0 && (
          <PieChart width={chartWidth} height={250}>
            <Pie
              data={chartData}
              cx="50%" cy="50%"
              innerRadius={70} outerRadius={85}
              paddingAngle={stats.total > 1 ? 2 : 0}
              dataKey="value"
              stroke="none"
              cornerRadius={5}
              animationDuration={1000}
              isAnimationActive={true}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} style={{ outline: 'none' }} />
              ))}
            </Pie>
          </PieChart>
        )}

        {/* Center Stats Button */}
        <button className="absolute inset-0 flex flex-col items-center justify-center group">
          <div className="flex flex-col items-center justify-center transition-transform pointer-events-auto cursor-pointer">
            <span onClick={onNavigate} className="text-4xl font-black text-slate-800 tracking-tighter leading-none">
              {stats.total}
            </span>
            <span className="text-small font-black text-slate-400 uppercase tracking-[0.2em] mt-1">
              Products
            </span>
          </div>
        </button>
      </div>

      {stats.total > 0 && (
        <ChartLegend
          safe={stats.safeCount}
          warning={stats.warningCount}
          danger={stats.dangerCount}
        />
      )}
    </div>
  );
};