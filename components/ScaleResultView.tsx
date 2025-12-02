import React from 'react';
import { ScaleResult } from '../types';
import { ArrowRight, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ScaleResultViewProps {
  result: ScaleResult;
  scaleTitle: string;
  onNext: () => void;
  isLastScale: boolean;
}

const ScaleResultView: React.FC<ScaleResultViewProps> = ({ result, scaleTitle, onNext, isLastScale }) => {
  
  // Transform group data for the chart
  const chartData = Object.values(result.groupScores).map((g: any) => ({
    name: g.title,
    score: g.score,
    max: g.maxScore,
    percentage: Math.round((g.score / g.maxScore) * 100) || 0
  }));

  const totalPercentage = Math.round((result.totalScore / result.maxPossibleScore) * 100) || 0;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <div className="inline-flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-full mb-4">
          <BarChart2 size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Ölçek Tamamlandı</h2>
        <p className="text-gray-600">{scaleTitle}</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Toplam Puan</h3>
          <div className="text-3xl font-bold text-indigo-600">
            {result.totalScore} <span className="text-sm text-gray-400 font-normal">/ {result.maxPossibleScore}</span>
          </div>
        </div>
        
        {/* Simple Progress Bar for Total */}
        <div className="w-full bg-gray-200 rounded-full h-4 mb-2 overflow-hidden">
          <div 
            className="bg-indigo-600 h-4 rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${totalPercentage}%` }}
          ></div>
        </div>
        <p className="text-right text-sm text-gray-500">Başarı Oranı: %{totalPercentage}</p>
      </div>

      <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Grup Detayları</h3>
        
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
              <XAxis type="number" domain={[0, 100]} hide />
              <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 12}} />
              <Tooltip 
                formatter={(value: number) => [`%${value}`, 'Puan']}
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="percentage" barSize={20} radius={[0, 4, 4, 0]}>
                {chartData.map((entry: any, index: number) => (
                   <Cell key={`cell-${index}`} fill={entry.percentage > 70 ? '#10b981' : entry.percentage > 40 ? '#f59e0b' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3 mt-4">
          {Object.entries(result.groupScores).map(([groupId, group]: [string, any]) => (
            <div key={groupId} className="flex justify-between items-center border-b border-gray-200 pb-2 last:border-0">
              <span className="text-sm font-medium text-gray-700">{group.title}</span>
              <span className="text-sm font-bold text-gray-900">{group.score} <span className="text-gray-400 font-normal">/ {group.maxScore}</span></span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full flex items-center justify-center py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition-colors shadow-lg shadow-indigo-200"
      >
        {isLastScale ? 'Tüm Sonuçları Gör' : 'Sıradaki Ölçeğe Geç'}
        <ArrowRight className="ml-2" size={20} />
      </button>
    </div>
  );
};

export default ScaleResultView;