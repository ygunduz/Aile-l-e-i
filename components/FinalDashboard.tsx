import React from 'react';
import { Scale, ScaleResult } from '../types';
import { RotateCcw, Download, CheckCircle } from 'lucide-react';

interface FinalDashboardProps {
  results: ScaleResult[];
  scales: Scale[];
  onRestart: () => void;
}

const FinalDashboard: React.FC<FinalDashboardProps> = ({ results, scales, onRestart }) => {
  
  return (
    <div className="animate-in fade-in duration-700 space-y-8 max-w-4xl mx-auto pb-12">
      <div className="text-center space-y-4 pt-8">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Değerlendirme Tamamlandı</h1>
        <p className="text-gray-500 max-w-lg mx-auto">Tüm ölçeklerdeki performans özetiniz aşağıdadır. Sonuçlarınızı inceleyebilir veya yazdırabilirsiniz.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {results.map((result) => {
          const scale = scales.find(s => s.id === result.scaleId);
          if (!scale) return null;

          const totalPercentage = Math.round((result.totalScore / result.maxPossibleScore) * 100) || 0;

          return (
            <div key={result.scaleId} className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 pb-6 border-b border-gray-100 gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{scale.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{scale.description}</p>
                </div>
                <div className="bg-indigo-50 px-5 py-3 rounded-xl min-w-[140px] text-center">
                   <span className="block text-xs text-indigo-400 font-semibold uppercase tracking-wider">Toplam Puan</span>
                   <span className="text-2xl font-bold text-indigo-700">{result.totalScore} <span className="text-base font-normal text-indigo-400">/ {result.maxPossibleScore}</span></span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                 {Object.values(result.groupScores).map((group: any) => {
                   const groupPercentage = Math.round((group.score / group.maxScore) * 100) || 0;
                   return (
                     <div key={group.title} className="space-y-2">
                       <div className="flex justify-between items-center text-sm">
                         <span className="font-medium text-gray-700">{group.title}</span>
                         <span className="font-bold text-gray-900">{group.score} <span className="text-gray-400 font-normal">/ {group.maxScore}</span></span>
                       </div>
                       <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                         <div 
                            className="bg-indigo-500 h-full rounded-full" 
                            style={{ width: `${groupPercentage}%` }}
                         />
                       </div>
                     </div>
                   );
                 })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t border-gray-200 mt-8">
        <button
          onClick={onRestart}
          className="flex items-center justify-center px-8 py-3 bg-white text-gray-700 border border-gray-300 rounded-xl hover:bg-gray-50 font-medium transition-colors shadow-sm"
        >
          <RotateCcw className="mr-2" size={20} />
          Testi Yeniden Başlat
        </button>
        <button
          onClick={() => window.print()}
          className="flex items-center justify-center px-8 py-3 bg-gray-900 text-white rounded-xl hover:bg-gray-800 font-medium transition-colors shadow-lg shadow-gray-200"
        >
          <Download className="mr-2" size={20} />
          Sonuçları Yazdır
        </button>
      </div>
    </div>
  );
};

export default FinalDashboard;