import React from 'react';
import { useApp } from '../hooks/useApp';
import { Page } from '../types';
import { motion } from 'motion/react';
import { User, Award, Flame, Star, LogOut, Settings, ChevronRight, Trophy } from 'lucide-react';
import { LEVELS } from '../constants';
import { CheckIn } from '../types';

export const ProfilePage: React.FC = () => {
  const { user, resetProgress, checkins } = useApp();
  
  const totalCheckins = Object.keys(checkins).length;
  const achievements = [
    { title: 'Primeiros Passos', desc: 'Ativou sua conta', unlocked: true, icon: Star },
    { title: 'Hidratada', desc: 'Bebeu 8 copos de água', unlocked: Object.values(checkins as Record<string, CheckIn>).some(c => c.water >= 8), icon: Trophy },
    { title: 'Focada', desc: 'Fez check-in 3 dias seguidos', unlocked: (user?.streak || 0) >= 3, icon: Award },
    { title: 'Miss Vidona', desc: 'Chegou ao nível máximo', unlocked: user?.level === 4, icon: Star },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-20">
      <header className="flex flex-col md:flex-row items-center gap-8 py-10">
        <div className="relative">
          <div className="w-32 h-32 bg-pink-100 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-pink-500 overflow-hidden">
             <User size={64} strokeWidth={1.5} />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-pink-500 text-white p-2 rounded-full shadow-lg border-2 border-white">
            <Trophy size={16} />
          </div>
        </div>
        <div className="text-center md:text-left flex-1">
          <h2 className="text-4xl font-serif font-bold text-pink-900 mb-2">{user?.name || 'Maravilhosa'}</h2>
          <p className="text-pink-900/40 text-lg mb-6">{user?.email}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="px-6 py-2 bg-pink-500 text-white rounded-full text-sm font-bold shadow-lg shadow-pink-100">
               Nível: {LEVELS[user?.level || 0]}
            </div>
            <div className="px-6 py-2 bg-white border border-pink-100 text-pink-900 rounded-full text-sm font-medium">
               {totalCheckins} Check-ins totais
            </div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="glass-card p-6 flex flex-col items-center gap-3">
            <Flame className="text-orange-500" size={32} />
            <span className="text-3xl font-bold text-pink-900">{user?.streak || 0}</span>
            <span className="text-xs uppercase font-bold text-pink-900/40 tracking-widest">Streak Atual</span>
         </div>
         <div className="glass-card p-6 flex flex-col items-center gap-3">
            <Star className="text-yellow-500" size={32} />
            <span className="text-3xl font-bold text-pink-900">{user?.points || 0}</span>
            <span className="text-xs uppercase font-bold text-pink-900/40 tracking-widest">Pontos Ganhos</span>
         </div>
         <div className="glass-card p-6 flex flex-col items-center gap-3">
            <Trophy className="text-pink-500" size={32} />
            <span className="text-3xl font-bold text-pink-900">{achievements.filter(a => a.unlocked).length}</span>
            <span className="text-xs uppercase font-bold text-pink-900/40 tracking-widest">Conquistas</span>
         </div>
      </div>

      <section className="glass-card p-10">
        <h3 className="text-2xl font-serif font-bold text-pink-900 mb-8">Conquistas</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((a, idx) => (
            <div key={idx} className={`p-6 rounded-3xl border flex items-center gap-6 transition-all ${
              a.unlocked ? 'bg-pink-50/50 border-pink-200 opacity-100' : 'bg-gray-50 border-gray-100 opacity-50 grayscale'
            }`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${a.unlocked ? 'bg-white text-pink-500' : 'bg-gray-200 text-gray-400'}`}>
                <a.icon size={28} />
              </div>
              <div>
                <h4 className="font-bold text-pink-900">{a.title}</h4>
                <p className="text-sm text-pink-900/40">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <button className="w-full glass-card p-6 flex items-center justify-between text-pink-900/60 hover:text-pink-900 transition-colors cursor-not-allowed">
           <div className="flex items-center gap-4">
             <Settings size={20} />
             <span className="font-medium">Configurações da Conta</span>
           </div>
           <ChevronRight size={18} />
        </button>
        <button 
          onClick={resetProgress}
          className="w-full glass-card p-6 flex items-center justify-between text-red-400 hover:text-red-500 border-red-50 transition-colors"
        >
           <div className="flex items-center gap-4">
             <LogOut size={20} />
             <span className="font-medium">Sair e Limpar Dados</span>
           </div>
           <ChevronRight size={18} />
        </button>
      </section>
    </div>
  );
};
