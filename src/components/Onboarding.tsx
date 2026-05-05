import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Page, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Heart, Target, Clock, AlertCircle, Stars } from 'lucide-react';

const steps = [
  {
    id: 'feelings',
    question: 'Como você está se sentindo hoje?',
    options: ['Cansada', 'Inspirada', 'Desmotivada', 'Ansiosa', 'Radiante'],
    icon: Heart
  },
  {
    id: 'goal',
    question: 'Qual seu maior objetivo?',
    options: ['Melhorar Autoestima', 'Criar Rotina', 'Ser mais Produtiva', 'Saúde Física', 'Paz Mental'],
    icon: Target
  },
  {
    id: 'routine',
    question: 'Como você descreveria sua rotina?',
    options: ['Caótica', 'Média', 'Organizada', 'Muito Rígida'],
    icon: Clock
  },
  {
    id: 'difficulty',
    question: 'Qual sua maior dificuldade?',
    options: ['Consistência', 'Acordar Cedo', 'Alimentação', 'Tempo para Mim'],
    icon: AlertCircle
  },
  {
    id: 'commitment',
    question: 'Qual seu nível de compromisso?',
    options: ['Vou tentar', 'Vou me esforçar', '100% comprometida'],
    icon: Stars
  }
];

export const Onboarding: React.FC = () => {
  const { setPage, setUser, user } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const handleSelect = (option: string) => {
    const stepId = steps[currentStep].id;
    setAnswers(prev => ({ ...prev, [stepId]: option }));
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const finish = () => {
    if (user) {
      const updatedUser: User = {
        ...user,
        onboarded: true,
        goals: [answers.goal],
      };
      setUser(updatedUser);
      setPage(Page.Home);
    }
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full">
        {/* Progress bar */}
        <div className="flex gap-2 mb-12">
          {steps.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${
                idx <= currentStep ? 'bg-pink-500' : 'bg-pink-200'
              }`} 
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="glass-card p-10 shadow-2xl shadow-pink-200"
          >
            <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 text-pink-500">
              <step.icon size={32} />
            </div>
            
            <h2 className="text-2xl font-serif font-bold text-pink-900 mb-8 leading-tight">
              {step.question}
            </h2>

            <div className="space-y-3">
              {step.options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left px-6 py-4 rounded-2xl border transition-all ${
                    answers[step.id] === option 
                      ? 'bg-pink-500 border-pink-500 text-white shadow-lg shadow-pink-200' 
                      : 'bg-white border-pink-100 text-pink-900 hover:border-pink-300'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between mt-10">
              <button 
                onClick={prev}
                disabled={currentStep === 0}
                className="text-pink-900/40 disabled:opacity-0 flex items-center gap-2 text-sm font-medium hover:text-pink-900 transition-colors"
              >
                <ArrowLeft size={16} /> Voltar
              </button>
              
              {currentStep === steps.length - 1 && answers[step.id] && (
                <button 
                  onClick={finish}
                  className="bg-pink-500 text-white px-8 py-3 rounded-full flex items-center gap-2 font-semibold shadow-lg shadow-pink-200 hover:bg-pink-600 transition-all active:scale-95"
                >
                  Finalizar <ArrowRight size={16} />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
