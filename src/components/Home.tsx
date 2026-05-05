import React from 'react';
import { useApp } from '../hooks/useApp';
import { Page } from '../types';
import { motion } from 'motion/react';
import { Droplet, Dumbbell, Apple, Brain, Flame, ArrowRight, Star } from 'lucide-react';
import { MOTIVATIONAL_PHRASES, LEVELS } from '../constants';

export const Home: React.FC = () => {
  const { user, checkins, updateCheckIn, setPage } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const todayCheckin = checkins[today] || { water: 0, workout: false, food: false, beauty: false, gratitude: false, mindset: false, sleep: false, selfEsteem: false };

  const phrase = MOTIVATIONAL_PHRASES[Math.floor(Date.now() / 86400000) % MOTIVATIONAL_PHRASES.length];

  const handleWaterClick = (idx: number) => {
    updateCheckIn(today, { water: idx + 1 });
  };

  const progressCards = [
    { label: 'Água', icon: Droplet, count: `${todayCheckin.water}/8`, color: 'text-blue-400', bg: 'bg-blue-50' },
    { label: 'Treino', icon: Dumbbell, status: todayCheckin.workout ? 'Concluído' : 'Pendente', color: 'text-pink-500', bg: 'bg-pink-50' },
    { label: 'Dieta', icon: Apple, status: todayCheckin.food ? 'No foco' : 'A registrar', color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Mente', icon: Brain, status: todayCheckin.mindset ? 'Zen' : 'Meditar', color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-10">
      {/* Header section */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          {user?.photo && (
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white shadow-lg hidden md:block">
              <img src={user.photo} alt={user.name} className="w-full h-full object-cover" />
            </div>
          )}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-pink-900 mb-2">
              Olá, {user?.name || 'Maravilhosa'} 🌸
            </h2>
            <p className="text-pink-900/50 font-light italic text-lg leading-relaxed">
              "{phrase}"
            </p>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="glass-card px-6 py-3 flex items-center gap-3">
            <Flame className="text-orange-500" fill="currentColor" size={24} />
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase text-pink-900/40 tracking-wider">Streak</span>
              <span className="text-xl font-bold text-pink-900">{user?.streak || 0} dias</span>
            </div>
          </div>
          <div className="glass-card px-6 py-3 flex items-center gap-3">
            <Star className="text-yellow-500" fill="currentColor" size={24} />
            <div className="flex flex-col">
              <span className="text-xs font-bold uppercase text-pink-900/40 tracking-wider">Nível</span>
              <span className="text-xl font-bold text-pink-900">{LEVELS[user?.level || 0]}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {progressCards.map((card, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ y: -5 }}
            className="glass-card p-6 flex flex-col items-center text-center gap-4"
          >
            <div className={`w-12 h-12 ${card.bg} rounded-2xl flex items-center justify-center ${card.color}`}>
              <card.icon size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-pink-900/40 uppercase tracking-widest mb-1">{card.label}</p>
              <p className="text-lg font-bold text-pink-900">{card.count || card.status}</p>
            </div>
          </motion.div>
        ))}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Water Tracker */}
        <section className="glass-card p-8 group">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-serif font-bold text-pink-900">Controle de Água</h3>
            <span className="text-pink-500 font-bold">{todayCheckin.water * 250}ml / 2000ml</span>
          </div>
          <div className="flex justify-between items-center gap-2">
            {Array.from({ length: 8 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleWaterClick(idx)}
                className={`flex-1 aspect-[2/3] rounded-xl flex flex-col items-center justify-end pb-3 transition-all ${
                  idx < todayCheckin.water 
                    ? 'bg-blue-400 text-white shadow-lg shadow-blue-100 scale-105' 
                    : 'bg-pink-100/50 text-pink-200 hover:bg-blue-100'
                }`}
              >
                <Droplet size={idx < todayCheckin.water ? 20 : 16} fill={idx < todayCheckin.water ? 'currentColor' : 'none'} />
              </button>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-pink-900/40 font-medium">
            {todayCheckin.water === 8 ? 'Meta de hidratação batida! ✨' : 'Clique nos copos para registrar sua água'}
          </p>
        </section>

        {/* Quick Checkin CTA */}
        <section className="bg-pink-500 rounded-3xl p-8 flex flex-col justify-between text-white relative overflow-hidden shadow-2xl shadow-pink-200">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl" />
          <div className="relative z-10">
            <h3 className="text-3xl font-serif font-bold mb-4">Check-in do Dia</h3>
            <p className="text-pink-50 opacity-80 mb-8 max-w-xs">
              Mantenha sua constância e suba de nível no Método Vidona. 
              Cada pequena vitória conta!
            </p>
          </div>
          <button 
            onClick={() => setPage(Page.CheckIn)}
            className="w-full bg-white text-pink-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-pink-50 transition-colors shadow-lg shadow-pink-900/10"
          >
            Fazer Check-in Agora <ArrowRight size={20} />
          </button>
        </section>
      </div>

      {/* 10 Day Plan Preview */}
      <section className="glass-card p-8 flex flex-col md:flex-row items-center justify-between gap-8 bg-gradient-to-br from-white/60 to-pink-100/40">
        <div className="flex gap-6 items-center">
          <div className="w-20 h-20 bg-pink-500 text-white rounded-3xl flex items-center justify-center text-3xl font-serif font-bold">
            {user?.level === 4 ? '👑' : user?.streak || 0}
          </div>
          <div>
            <h3 className="text-xl font-serif font-bold text-pink-900">Seu Progresso no Glow Up</h3>
            <p className="text-pink-900/50">Complete 10 dias para se tornar uma Miss.</p>
          </div>
        </div>
        <button 
          onClick={() => setPage(Page.Plan)}
          className="px-8 py-3 bg-white border border-pink-200 text-pink-500 font-bold rounded-full hover:bg-pink-50 transition-colors"
        >
          Ver Plano de 10 Dias
        </button>
      </section>
    </div>
  );
};
