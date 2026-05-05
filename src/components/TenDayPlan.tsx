import React from 'react';
import { useApp } from '../hooks/useApp';
import { TEN_DAY_PLAN } from '../constants';
import { motion } from 'motion/react';
import { Lock, CheckCircle, Flame, Dumbbell, Sparkles } from 'lucide-react';

export const TenDayPlan: React.FC = () => {
  const { user } = useApp();
  const currentStreak = user?.streak || 0;

  return (
    <div className="max-w-3xl mx-auto space-y-12 pb-20">
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1 bg-pink-500 text-white rounded-full text-xs font-bold uppercase tracking-widest">
          <Flame size={14} /> Jornada dos 10 Dias
        </div>
        <h2 className="text-4xl font-serif font-bold text-pink-900 leading-tight">
          Sua Evolução Constante 🌸
        </h2>
        <p className="text-pink-900/40 max-w-md mx-auto leading-relaxed">
          Cada dia uma nova missão para elevar sua autoestima e transformar sua rotina.
        </p>
      </header>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-pink-100 -translate-x-1/2 z-0" />

        <div className="space-y-12 relative z-10">
          {TEN_DAY_PLAN.map((item, idx) => {
            const isUnlocked = idx <= currentStreak;
            const isToday = idx === currentStreak;
            const isCompleted = idx < currentStreak;

            return (
              <div key={item.day} className={`flex flex-col md:flex-row gap-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Connector point */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className={`w-8 h-8 rounded-full border-4 border-pink-50 flex items-center justify-center shadow-lg transition-colors ${
                    isUnlocked ? 'bg-pink-500' : 'bg-pink-200'
                  }`}>
                    {isCompleted ? <CheckCircle size={16} className="text-white" /> : <span className="text-[10px] font-bold text-white tracking-tighter">{item.day}</span>}
                  </div>
                </div>

                {/* Content card */}
                <div className={`flex-1 ml-12 md:ml-0 ${idx % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                  <motion.div 
                    initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={`glass-card p-6 relative overflow-hidden transition-all ${
                      isUnlocked ? 'bg-white opacity-100' : 'opacity-40 grayscale pointer-events-none'
                    } ${isToday ? 'ring-2 ring-pink-500 shadow-xl shadow-pink-200' : ''}`}
                  >
                    {!isUnlocked && (
                      <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-20">
                        <Lock className="text-pink-300" size={32} />
                      </div>
                    )}

                    <div className={`flex items-center gap-3 mb-4 ${idx % 2 === 0 ? 'md:flex-row-reverse' : 'flex-row'}`}>
                      <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center text-pink-500">
                        <Sparkles size={20} />
                      </div>
                      <h3 className="text-xl font-serif font-bold text-pink-900">Dia {item.day}: {item.title}</h3>
                    </div>

                    <div className="space-y-4">
                      <div className="bg-pink-50/50 p-4 rounded-2xl">
                        <p className="text-xs font-bold text-pink-500 uppercase tracking-widest mb-1">Missão</p>
                        <p className="text-pink-900 leading-relaxed font-medium">{item.mission}</p>
                      </div>

                      <div className="flex items-center gap-2 text-pink-900 font-light italic">
                        <Dumbbell size={16} className="text-pink-300" />
                        <span className="text-sm">{item.workout}</span>
                      </div>
                    </div>

                    {isToday && (
                      <div className="mt-6 pt-6 border-t border-pink-100">
                        <p className="font-serif italic text-pink-500">"{item.phrase}"</p>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block flex-1" />
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="text-center pt-8 pb-12">
        <p className="text-sm text-pink-900/40 italic">
          Mantenha sua chama acesa. Um dia após o outro. ✨
        </p>
      </div>
    </div>
  );
};
