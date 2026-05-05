import React from 'react';
import { useApp } from '../hooks/useApp';
import { motion } from 'motion/react';
import { Sun, CloudSun, Moon, PenTool, Save } from 'lucide-react';

export const PlannerPage: React.FC = () => {
  const { planner, updatePlanner } = useApp();
  const today = new Date().toISOString().split('T')[0];
  const todayPlanner = planner[today] || { morning: '', afternoon: '', night: '' };

  const sections = [
    { id: 'morning', label: 'Manhã', icon: Sun, color: 'text-amber-500', bg: 'bg-amber-50', placeholder: 'Ex: Meditação, café da manhã nutritivo...' },
    { id: 'afternoon', label: 'Tarde', icon: CloudSun, color: 'text-orange-500', bg: 'bg-orange-50', placeholder: 'Ex: Trabalho focado, treino, caminhada...' },
    { id: 'night', label: 'Noite', icon: Moon, color: 'text-indigo-500', bg: 'bg-indigo-50', placeholder: 'Ex: Skincare, leitura, sono reparador...' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pink-900">Meu Planner Diário 📋</h2>
          <p className="text-pink-900/40">Planeje seu dia para ser sua melhor versão.</p>
        </div>
        <div className="text-pink-500 font-bold bg-pink-100 px-4 py-1 rounded-full text-sm">
          {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </header>

      <div className="space-y-6">
        {sections.map((section) => (
          <div key={section.id} className="glass-card p-8 group focus-within:ring-2 focus-within:ring-pink-300 transition-all">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 ${section.bg} rounded-2xl flex items-center justify-center ${section.color}`}>
                <section.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-pink-900">{section.label}</h3>
            </div>
            
            <div className="relative">
              <textarea
                value={todayPlanner[section.id as keyof typeof todayPlanner]}
                onChange={(e) => updatePlanner(today, section.id as any, e.target.value)}
                placeholder={section.placeholder}
                rows={4}
                className="w-full bg-pink-50/50 rounded-2xl p-6 text-pink-900 placeholder:text-pink-900/20 focus:outline-none border-transparent focus:border-pink-200 transition-all resize-none"
              />
              <div className="absolute top-4 right-4 text-pink-500/30 group-focus-within:text-pink-500 transition-colors">
                <PenTool size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-pink-500 rounded-3xl p-8 text-center text-white space-y-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto">
          <Save size={24} />
        </div>
        <h4 className="text-xl font-bold">Auto-Salvamento Ativado</h4>
        <p className="text-pink-100 text-sm font-light">Tudo o que você escreve é salvo automaticamente no seu dispositivo.</p>
      </div>
    </div>
  );
};
