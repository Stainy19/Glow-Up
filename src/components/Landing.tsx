import React from 'react';
import { useApp } from '../hooks/useApp';
import { Page } from '../types';
import { motion } from 'motion/react';
import { Sparkles, Heart, Zap, Coffee } from 'lucide-react';

export const Landing: React.FC = () => {
  const { setPage } = useApp();

  return (
    <div className="min-h-screen bg-pink-100 flex flex-col items-center justify-center relative overflow-hidden px-6 py-12">
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-pink-200/50 rounded-full blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-80 h-80 bg-pink-300/30 rounded-full blur-3xl" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-2xl z-10"
      >
        <span className="inline-block px-4 py-1.5 bg-white/50 backdrop-blur-sm rounded-full text-pink-500 text-xs font-semibold uppercase tracking-widest mb-6">
          🌸 Método Vidona
        </span>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-pink-900 mb-6 leading-tight">
          Sua jornada de <span className="italic text-pink-500 underline decoration-pink-200 underline-offset-8">Glow Up</span> começa aqui.
        </h1>
        <p className="text-lg text-pink-900/70 mb-10 leading-relaxed font-light">
          Um guia completo para autoestima, hábitos e rotina. 
          100% gratuito. Leve, sofisticado e pensado para você evoluir com constância.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Heart, label: 'Autoestima' },
            { icon: Zap, label: 'Energia' },
            { icon: Coffee, label: 'Rotina' },
            { icon: Sparkles, label: 'Evolução' }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-4 flex flex-col items-center gap-2">
              <item.icon size={20} className="text-pink-400" />
              <span className="text-xs font-medium text-pink-900/60 uppercase tracking-tighter">{item.label}</span>
            </div>
          ))}
        </div>

        <button 
          onClick={() => setPage(Page.Register)}
          className="group relative px-12 py-5 bg-pink-500 text-white rounded-full font-semibold text-lg shadow-xl shadow-pink-200 hover:bg-pink-600 transition-all active:scale-95 flex items-center gap-3 mx-auto overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-3">
            Começar Agora <Sparkles size={20} />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </motion.div>

      <div className="mt-12 text-pink-900/40 text-sm font-light">
        Acesso vitalício gratuito • Sem anúncios • Focado em resultados
      </div>
    </div>
  );
};
