import React from 'react';
import { Question } from '../types';
import { CheckCircle2, Circle } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  currentValue?: number;
  onAnswer: (value: number) => void;
  isExiting: boolean;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, currentValue, onAnswer, isExiting }) => {
  return (
    <div className={`transition-all duration-300 transform ${isExiting ? 'opacity-0 -translate-x-10' : 'opacity-100 translate-x-0'}`}>
      <h3 className="text-xl md:text-2xl font-semibold text-gray-800 mb-6 leading-relaxed">
        {question.text}
      </h3>
      
      <div className="space-y-3">
        {question.options.map((option) => {
          const isSelected = currentValue === option.value;
          return (
            <button
              key={option.value}
              onClick={() => onAnswer(option.value)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group
                ${isSelected 
                  ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                  : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                }`}
            >
              <span className={`font-medium ${isSelected ? 'text-indigo-900' : 'text-gray-700'}`}>
                {option.label}
              </span>
              
              <div className={`ml-4 ${isSelected ? 'text-indigo-600' : 'text-gray-300 group-hover:text-indigo-300'}`}>
                {isSelected ? <CheckCircle2 size={24} /> : <Circle size={24} />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionCard;