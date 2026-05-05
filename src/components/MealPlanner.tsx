import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Page, MealPlan } from '../types';
import { PROTEINS, CARBS, VEGGIES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, Check, ChefHat, Sparkles, RefreshCw } from 'lucide-react';

export const MealPlanner: React.FC = () => {
  const { mealPreferences, updateMealPreferences, weeklyMealPlan, setWeeklyMealPlan } = useApp();
  const [activeTab, setActiveTab] = useState<'prefs' | 'plan'>(weeklyMealPlan.length > 0 ? 'plan' : 'prefs');

  const togglePreference = (category: 'protein' | 'carb' | 'veggie', item: string) => {
    const current = mealPreferences[category];
    const updated = current.includes(item) 
      ? current.filter(i => i !== item)
      : [...current, item];
    
    updateMealPreferences({ ...mealPreferences, [category]: updated });
  };

  const generatePlan = () => {
    if (mealPreferences.protein.length === 0 || mealPreferences.carb.length === 0 || mealPreferences.veggie.length === 0) {
      alert("Por favor, escolha pelo menos um item de cada categoria ✨");
      return;
    }

    const newPlan: MealPlan[] = Array.from({ length: 7 }).map(() => {
      const getRand = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
      
      const protein = getRand(mealPreferences.protein);
      const carb = getRand(mealPreferences.carb);
      const veggie = getRand(mealPreferences.veggie);

      return {
        breakfast: mealPreferences.protein.includes('Whey 🥤') ? 'Shake de Whey com Banana' : 'Ovos mexidos com Tapioca',
        lunch: `${protein} com ${carb} e ${veggie}`,
        dinner: `${protein} com ${veggie} (Leve)`,
        snack: mealPreferences.protein.includes('Whey 🥤') ? 'Iogurte com Whey' : 'Fruta com castanhas'
      };
    });

    setWeeklyMealPlan(newPlan);
    setActiveTab('plan');
  };

  const categories = [
    { id: 'protein', title: 'Proteínas', items: PROTEINS, color: 'text-pink-500' },
    { id: 'carb', title: 'Carboidratos', items: CARBS, color: 'text-orange-500' },
    { id: 'veggie', title: 'Legumes / Verduras', items: VEGGIES, color: 'text-green-500' },
  ];

  const weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <header className="text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-3xl font-serif font-bold text-pink-900 mb-2">Cardápio Personalizado 🍽️</h2>
          <p className="text-pink-900/40">Gere sua alimentação da semana com base no que você gosta.</p>
        </div>
        
        <div className="flex bg-pink-100 p-1 rounded-full">
          <button 
            onClick={() => setActiveTab('prefs')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'prefs' ? 'bg-white text-pink-500 shadow-sm' : 'text-pink-900/40'}`}
          >
            Preferências
          </button>
          <button 
            onClick={() => setActiveTab('plan')}
            disabled={weeklyMealPlan.length === 0}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === 'plan' ? 'bg-white text-pink-500 shadow-sm' : 'text-pink-900/40 disabled:opacity-50'}`}
          >
            Meu Plano
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'prefs' ? (
          <motion.div
            key="prefs"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <div key={cat.id} className="glass-card p-6">
                  <h3 className={`text-sm font-bold uppercase tracking-widest mb-6 ${cat.color}`}>{cat.title}</h3>
                  <div className="space-y-3">
                    {cat.items.map((item) => (
                      <button
                        key={item}
                        onClick={() => togglePreference(cat.id as any, item)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border transition-all ${
                          mealPreferences[cat.id as 'protein' | 'carb' | 'veggie'].includes(item)
                            ? 'bg-pink-50 border-pink-500 text-pink-900'
                            : 'bg-white border-pink-100 text-pink-900/60 hover:border-pink-300'
                        }`}
                      >
                        <span className="font-medium">{item}</span>
                        {mealPreferences[cat.id as 'protein' | 'carb' | 'veggie'].includes(item) && (
                          <div className="bg-pink-500 text-white p-1 rounded-full">
                            <Check size={12} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button 
              onClick={generatePlan}
              className="w-full bg-pink-500 text-white py-6 rounded-3xl font-bold text-xl flex items-center justify-center gap-3 shadow-xl shadow-pink-200 hover:bg-pink-600 transition-all active:scale-95"
            >
              <ChefHat size={28} /> Gerar Cardápio da Semana
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="plan"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
              {weeklyMealPlan.map((day, idx) => (
                <div key={idx} className="glass-card p-4 flex flex-col gap-4">
                  <h3 className="text-pink-500 font-bold text-center border-b border-pink-100 pb-2">{weekDays[idx]}</h3>
                  
                  <div className="space-y-4">
                    {[
                      { label: 'Café', val: day.breakfast, time: 'Manhã' },
                      { label: 'Almoço', val: day.lunch, time: 'Tarde' },
                      { label: 'Lanche', val: day.snack, time: 'Tarde' },
                      { label: 'Jantar', val: day.dinner, time: 'Noite' },
                    ].map((meal, mIdx) => (
                      <div key={mIdx}>
                        <span className="text-[10px] uppercase font-bold text-pink-900/30 tracking-tighter block">{meal.label}</span>
                        <p className="text-xs font-medium text-pink-900 leading-tight">{meal.val}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setActiveTab('prefs')}
                className="px-8 py-3 bg-white border border-pink-200 text-pink-900/60 rounded-full font-bold flex items-center gap-2 hover:text-pink-500 transition-colors"
              >
                <RefreshCw size={18} /> Ajustar Preferências
              </button>
              <button 
                onClick={generatePlan}
                className="px-8 py-3 bg-pink-500 text-white rounded-full font-bold flex items-center gap-2 shadow-lg shadow-pink-200 hover:bg-pink-600"
              >
                <Sparkles size={18} /> Gerar Novo Plano
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
