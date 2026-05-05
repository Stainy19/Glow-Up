import React from 'react';
import { useApp } from '../hooks/useApp';
import { Page } from '../types';
import { Home, CheckCircle, Calendar, Utensils, ClipboardList, User, LogOut } from 'lucide-react';
import { motion } from 'motion/react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentPage, setPage, user } = useApp();

  if (currentPage === Page.Landing || currentPage === Page.Onboarding || currentPage === Page.Login || currentPage === Page.Register) {
    return <main className="min-h-screen">{children}</main>;
  }

  const navItems = [
    { id: Page.Home, icon: Home, label: 'Home' },
    { id: Page.CheckIn, icon: CheckCircle, label: 'Check-in' },
    { id: Page.Plan, icon: Calendar, label: 'Plano' },
    { id: Page.Meal, icon: Utensils, label: 'Cardápio' },
    { id: Page.Planner, icon: ClipboardList, label: 'Planner' },
    { id: Page.Profile, icon: User, label: 'Perfil' },
  ];

  return (
    <div className="min-h-screen pb-24 md:pb-0 md:pt-20">
      {/* Desktop Navbar */}
      <nav className="fixed top-0 left-0 right-0 hidden md:flex items-center justify-between px-12 py-4 bg-white/80 backdrop-blur-lg border-b border-pink-100 z-50">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => setPage(Page.Home)}>
          <span className="text-2xl">🌸</span>
          <h1 className="text-xl font-serif font-bold text-pink-500 italic">Glow Up</h1>
        </div>
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                currentPage === item.id ? 'text-pink-500' : 'text-pink-900/60 hover:text-pink-500'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] md:hidden bg-white/90 backdrop-blur-xl border border-pink-100 rounded-full py-4 px-6 shadow-xl z-50 flex justify-between items-center">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`flex flex-col items-center gap-1 transition-transform active:scale-90 ${
              currentPage === item.id ? 'text-pink-500' : 'text-pink-900/40'
            }`}
          >
            <item.icon size={22} />
          </button>
        ))}
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
};
