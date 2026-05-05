import React from 'react';
import { useApp } from '../hooks/useApp';
import { Page, CheckIn } from '../types';
import { motion } from 'motion/react';
import { 
  Droplet, Dumbbell, Utensils, Sparkles, 
  HandHeart, Brain, Moon, Heart, ChevronLeft, Check 
} from 'lucide-react';

export const CheckInPage: React.FC = () => {
  const { checkins, updateCheckIn, setPage, user, setUser } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const todayCheckin = checkins[today] || { 
    date: today, water: 0, workout: false, food: false, beauty: false, 
    gratitude: false, mindset: false, sleep: false, selfEsteem: false 
  };

  const tasks = [
    { id: 'workout', label: 'Treino', icon: Dumbbell, color: 'text-pink-500', bg: 'bg-pink-50' },
    { id: 'food', label: 'Alimentação saudável', icon: Utensils, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'beauty', label: 'Autocuidado / Skincare', icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'gratitude', label: 'Gratidão do dia', icon: HandHeart, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { id: 'mindset', label: 'Leitura / Mentalidade', icon: Brain, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'sleep', label: 'Sono de qualidade', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-50' },
    { id: 'selfEsteem', label: 'Autoestima', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
  ];

  const handleToggle = (id: keyof CheckIn) => {
    const isNowActive = !todayCheckin[id];
    updateCheckIn(today, { [id]: isNowActive });
    
    // Simple gamification feedback
    if (isNowActive && user) {
      setUser({
        ...user,
        points: user.points + 10,
        streak: (id === 'workout' && !todayCheckin.workout) ? (user.streak + 1) : user.streak
      });
    }
  };

  const completedCount = tasks.filter(t => todayCheckin[t.id as keyof CheckIn]).length;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="flex items-center gap-4">
        <button 
          onClick={() => setPage(Page.Home)}
          className="w-12 h-12 glass-card flex items-center justify-center text-pink-500 hover:bg-pink-50 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h2 className="text-3xl font-serif font-bold text-pink-900">Check-in Diário</h2>
          <p className="text-pink-900/40">Registre suas pequenas vitórias de hoje.</p>
        </div>
      </header>

      <section className="glass-card p-4 overflow-hidden relative">
        <div className="absolute top-0 left-0 h-full bg-pink-100 transition-all duration-700" style={{ width: `${(completedCount / tasks.length) * 100}%` }} />
        <div className="relative z-10 flex justify-between items-center px-4">
          <span className="font-bold text-pink-900">{completedCount} de {tasks.length} concluídos</span>
          <span className="text-pink-500 font-bold">{Math.round((completedCount / tasks.length) * 100)}%</span>
        </div>
      </section>

      <div className="space-y-3">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => handleToggle(task.id as keyof CheckIn)}
            className={`w-full glass-card p-6 flex items-center justify-between transition-all group ${
              todayCheckin[task.id as keyof CheckIn] 
                ? 'bg-pink-50 border-pink-200' 
                : 'hover:border-pink-300'
            }`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${task.bg} rounded-2xl flex items-center justify-center ${task.color} group-hover:scale-110 transition-transform`}>
                <task.icon size={24} />
              </div>
              <span className={`text-lg font-medium ${todayCheckin[task.id as keyof CheckIn] ? 'text-pink-900' : 'text-pink-900/60'}`}>
                {task.label}
              </span>
            </div>
            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
              todayCheckin[task.id as keyof CheckIn] 
                ? 'bg-pink-500 border-pink-500 text-white' 
                : 'border-pink-100'
            }`}>
              {todayCheckin[task.id as keyof CheckIn] && <Check size={18} />}
            </div>
          </button>
        ))}
      </div>

      <div className="pt-8 pt-pb-12 text-center">
        <p className="text-pink-900/30 text-sm font-light leading-relaxed">
          O Método Vidona não é sobre perfeição.<br/>
          É sobre aparecer para você mesma, todos os dias. 🌸
        </p>
      </div>
    </div>
  );
};
