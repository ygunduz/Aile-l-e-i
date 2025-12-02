import React, { useState, useMemo, useEffect } from 'react';
import { SCALES_DATA } from './constants';
import { AnswerState, ScaleResult } from './types';
import QuestionCard from './components/QuestionCard';
import ScaleResultView from './components/ScaleResultView';
import FinalDashboard from './components/FinalDashboard';
import { calculateScaleResult } from './utils/scoring';
import { ChevronRight, ClipboardList, ArrowLeft } from 'lucide-react';

const STORAGE_KEY = 'assessment_app_state_v1';

const App: React.FC = () => {
  // --- State Initialization with LocalStorage ---
  
  const loadInitialState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load state", e);
    }
    return null;
  };

  const savedData = loadInitialState();

  const [appState, setAppState] = useState<'welcome' | 'testing' | 'scale_summary' | 'final_dashboard'>(
    savedData?.appState || 'welcome'
  );
  
  const [currentScaleIndex, setCurrentScaleIndex] = useState(savedData?.currentScaleIndex || 0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(savedData?.currentQuestionIndex || 0);
  
  const [answers, setAnswers] = useState<AnswerState>(savedData?.answers || {});
  const [results, setResults] = useState<ScaleResult[]>(savedData?.results || []);
  
  // Animation state
  const [isExiting, setIsExiting] = useState(false);

  // --- Persistence Effect ---
  useEffect(() => {
    const stateToSave = {
      appState,
      currentScaleIndex,
      currentQuestionIndex,
      answers,
      results
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  }, [appState, currentScaleIndex, currentQuestionIndex, answers, results]);

  // --- Derived Data ---
  const currentScale = SCALES_DATA[currentScaleIndex];
  
  // Flatten questions for easier navigation within a scale
  const currentScaleQuestions = useMemo(() => {
    return currentScale ? currentScale.questions : [];
  }, [currentScale]);

  const currentQuestion = currentScaleQuestions[currentQuestionIndex];
  
  // --- Handlers ---

  const handleStart = () => {
    // Clear storage for a fresh start
    localStorage.removeItem(STORAGE_KEY);
    
    setAppState('testing');
    setCurrentScaleIndex(0);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setResults([]);
  };

  const handleAnswer = (value: number) => {
    // 1. Save answer
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));

    // 2. Trigger exit animation
    setIsExiting(true);

    // 3. Wait for animation, then advance
    setTimeout(() => {
      setIsExiting(false);
      
      if (currentQuestionIndex < currentScaleQuestions.length - 1) {
        // Move to next question
        setCurrentQuestionIndex(prev => prev + 1);
      } else {
        // End of Scale
        handleFinishScale();
      }
    }, 300); // Wait time matching CSS transition
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinishScale = () => {
    // Calculate results for this specific scale
    // Note: We need to use the latest answers state, but React state updates might be pending.
    // However, since handleAnswer updates state and triggers timeout, 'answers' should be fresh enough here 
    // for the *current* question update? 
    // Actually, setAnswers is async. To be safe, we recalculate using the prev answers + current update logic if needed,
    // but since we are inside a timeout in handleAnswer, the re-render has happened.
    // BUT handleFinishScale is called from the timeout.
    
    // Safety check: ensure the last answer is included if the user clicked fast
    // In this flow, handleAnswer sets state, then waits 300ms. The re-render happens immediately.
    // So 'answers' in this scope (closure) might be stale if we don't rely on the re-rendered component cycle.
    // However, for simplicity in this structure: 
    // The safest way is to calculate result based on 'answers' state which will be updated by the time this runs 
    // IF we assume the component re-rendered. 
    // But setTimeout closes over the scope. 
    // To fix this potential stale state issue, we will rely on the fact that we just updated the state.
    
    // Better approach: We need the *latest* answers to calculate score.
    // We can't easily get it inside the closure of setTimeout without a ref or functional update hack.
    // So we will pass the "final answer" to this function or just trust the state update speed for now 
    // (usually OK for 300ms delay), OR better: Calculate result in a useEffect observing indexes, 
    // but that complicates flow.
    
    // Let's use a functional update on results to ensure we have access to the latest answers? No, that doesn't give us access to answers.
    // We will assume the 300ms is enough for the state to flush. 
    
    setAppState('scale_summary');
    
    // Defer calculation slightly to ensure state is readable or calculate using current answers + pending
    // Actually, let's just use the current 'answers' state. In 99% of React 18+ cases with 300ms delay, it's fine.
    // But to be strictly correct, we'll calculate it inside the render of 'scale_summary' or here.
    
    // For now, let's calculate it here.
    setResults(prevResults => {
       // Check if we already have a result for this scale to avoid duplicates if strict mode double invokes
       const existing = prevResults.findIndex(r => r.scaleId === currentScale.id);
       if (existing !== -1) return prevResults;

       // We create a temporary answers object that definitely includes the current question's answer
       // This is tricky inside the closure. 
       // Instead, let's just trigger the state change to 'scale_summary' and calculate the result 
       // as a side effect or just before rendering the summary view.
       
       return prevResults;
    });
  };
  
  // We calculate the result when entering the summary view to ensure we have all data
  useEffect(() => {
    if (appState === 'scale_summary' && currentScale) {
        setResults(prev => {
            // Avoid adding duplicate result for the same scale
            if (prev.find(r => r.scaleId === currentScale.id)) return prev;
            
            const result = calculateScaleResult(currentScale, answers);
            return [...prev, result];
        });
    }
  }, [appState, currentScale, answers]);

  const handleNextScale = () => {
    if (currentScaleIndex < SCALES_DATA.length - 1) {
      setCurrentScaleIndex(prev => prev + 1);
      setCurrentQuestionIndex(0);
      setAppState('testing');
    } else {
      setAppState('final_dashboard');
    }
  };

  // --- Renders ---

  const renderProgressBar = () => {
    const totalQ = currentScaleQuestions.length;
    const progress = ((currentQuestionIndex + 1) / totalQ) * 100;

    return (
      <div className="w-full bg-gray-200 h-2 rounded-full mb-6 overflow-hidden">
        <div 
          className="bg-indigo-600 h-2 rounded-full transition-all duration-300 ease-out" 
          style={{ width: `${progress}%` }}
        />
      </div>
    );
  };

  if (appState === 'welcome') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center animate-in fade-in zoom-in duration-500">
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <ClipboardList size={40} />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Çoklu Ölçek Değerlendirme</h1>
          <p className="text-gray-600 mb-8 text-lg leading-relaxed">
            Bu uygulama, {SCALES_DATA.length} farklı ölçek üzerinden yetkinliklerinizi ve durumunuzu analiz eder.
            Soruları size en uygun şekilde cevaplayın. Her ölçek sonunda detaylı analiz göreceksiniz.
          </p>
          
          {savedData && (
             <div className="mb-6 p-4 bg-amber-50 text-amber-800 rounded-lg text-sm border border-amber-200">
                Daha önce yarım bıraktığınız bir test bulundu. "Devam Et" diyerek kaldığınız yerden sürdürebilirsiniz.
             </div>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {savedData && (
                <button 
                onClick={() => setAppState(savedData.appState)}
                className="px-8 py-4 font-semibold text-indigo-600 bg-white border-2 border-indigo-100 rounded-full hover:bg-indigo-50 transition-all"
              >
                Kaldığım Yerden Devam Et
              </button>
            )}
            
            <button 
              onClick={handleStart}
              className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-indigo-600 rounded-full hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600"
            >
              {savedData ? 'Yeniden Başlat' : 'Değerlendirmeyi Başlat'}
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (appState === 'final_dashboard') {
    return (
      <div className="min-h-screen p-4 md:p-8 bg-gray-50">
         <FinalDashboard results={results} scales={SCALES_DATA} onRestart={handleStart} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gray-50">
      <div className="max-w-2xl w-full">
        
        {/* Header / Meta info */}
        {appState === 'testing' && (
           <div className="mb-6 flex justify-between items-end px-2">
             <div>
               <span className="text-xs font-bold tracking-wider text-indigo-600 uppercase">Ölçek {currentScaleIndex + 1} / {SCALES_DATA.length}</span>
               <h2 className="text-xl font-bold text-gray-800 mt-1">{currentScale.title}</h2>
             </div>
             <div className="text-sm font-medium text-gray-500">
               Soru {currentQuestionIndex + 1} / {currentScaleQuestions.length}
             </div>
           </div>
        )}

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 relative min-h-[400px] flex flex-col justify-center">
          
          {appState === 'testing' && (
            <>
              {renderProgressBar()}
              
              <QuestionCard 
                question={currentQuestion}
                currentValue={answers[currentQuestion.id]}
                onAnswer={handleAnswer}
                isExiting={isExiting}
              />

              <div className="mt-8 flex justify-between items-center">
                 <button 
                   onClick={handlePrevious}
                   disabled={currentQuestionIndex === 0}
                   className={`flex items-center text-sm font-medium transition-colors 
                     ${currentQuestionIndex === 0 
                       ? 'text-gray-300 cursor-not-allowed' 
                       : 'text-gray-500 hover:text-indigo-600'
                     }`}
                 >
                   <ArrowLeft size={16} className="mr-1" />
                   Önceki Soru
                 </button>
                 <span className="text-xs text-gray-300">Seçeneklerden birine tıklayarak ilerleyin</span>
              </div>
            </>
          )}

          {appState === 'scale_summary' && results.length > currentScaleIndex && (
            <ScaleResultView 
              result={results[currentScaleIndex]} // Access result by index instead of pop() to be safe
              scaleTitle={currentScale.title}
              onNext={handleNextScale}
              isLastScale={currentScaleIndex === SCALES_DATA.length - 1}
            />
          )}
          
        </div>
      </div>
    </div>
  );
};

export default App;