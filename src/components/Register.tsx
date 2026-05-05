import React, { useState } from 'react';
import { useApp } from '../hooks/useApp';
import { Page, User } from '../types';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, User as UserIcon, Mail, Lock } from 'lucide-react';

export const Register: React.FC = () => {
  const { setPage, setUser } = useApp();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) return;

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      level: 0,
      points: 0,
      streak: 0,
      onboarded: false,
      goals: []
    };

    setUser(newUser);
    setPage(Page.Onboarding);
  };

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card max-w-md w-full p-10 shadow-2xl shadow-pink-200"
      >
        <div className="text-center mb-10">
          <span className="text-3xl mb-4 block">🌸</span>
          <h2 className="text-3xl font-serif font-bold text-pink-900 mb-2">Crie sua conta</h2>
          <p className="text-pink-900/40">Sua jornada de evolução começa aqui.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
             <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" size={18} />
             <input
              type="text"
              placeholder="Seu nome"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-pink-50 border border-pink-100 rounded-2xl py-4 pl-12 pr-6 text-pink-900 focus:outline-none focus:border-pink-500 transition-all"
             />
          </div>
          <div className="relative">
             <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" size={18} />
             <input
              type="email"
              placeholder="Seu e-mail"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-pink-50 border border-pink-100 rounded-2xl py-4 pl-12 pr-6 text-pink-900 focus:outline-none focus:border-pink-500 transition-all"
             />
          </div>
          <div className="relative">
             <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300" size={18} />
             <input
              type="password"
              placeholder="Sua senha"
              required
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-pink-50 border border-pink-100 rounded-2xl py-4 pl-12 pr-6 text-pink-900 focus:outline-none focus:border-pink-500 transition-all"
             />
          </div>

          <button 
            type="submit"
            className="w-full bg-pink-500 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-pink-200 hover:bg-pink-600 transition-all mt-6 active:scale-95"
          >
            Cadastrar Gratuitamente <Sparkles size={18} />
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-pink-900/40">
           Já tem uma conta? <button onClick={() => setPage(Page.Login)} className="text-pink-500 font-bold hover:underline">Entre aqui</button>
        </p>
      </motion.div>
    </div>
  );
};
