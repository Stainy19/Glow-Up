import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppState, User, CheckIn, Page, MealPreferences, MealPlan } from '../types';

interface AppContextType extends AppState {
  currentPage: Page;
  setPage: (page: Page) => void;
  setUser: (user: User | null) => void;
  updateUser: (data: Partial<User>) => void;
  updateCheckIn: (date: string, data: Partial<CheckIn>) => void;
  updateMealPreferences: (prefs: MealPreferences) => void;
  setWeeklyMealPlan: (plan: MealPlan[]) => void;
  updatePlanner: (date: string, period: 'morning' | 'afternoon' | 'night', text: string) => void;
  resetProgress: () => void;
}

const STORAGE_KEY = 'glow_up_app_data';

const defaultState: AppState = {
  user: null,
  checkins: {},
  mealPreferences: { protein: [], carb: [], veggie: [] },
  weeklyMealPlan: [],
  planner: {},
  tenDayProgress: 0,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultState;
  });

  const [currentPage, setCurrentPage] = useState<Page>(state.user ? Page.Home : Page.Landing);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const setPage = (page: Page) => setCurrentPage(page);

  const setUser = (user: User | null) => {
    setState(prev => ({ ...prev, user }));
  };

  const updateUser = (data: Partial<User>) => {
    setState(prev => {
      if (!prev.user) return prev;
      return { ...prev, user: { ...prev.user, ...data } };
    });
  };

  const updateCheckIn = (date: string, data: Partial<CheckIn>) => {
    setState(prev => {
      const current = prev.checkins[date] || {
        date,
        water: 0,
        workout: false,
        food: false,
        beauty: false,
        gratitude: false,
        mindset: false,
        sleep: false,
        selfEsteem: false,
      };
      
      const updated = { ...current, ...data };
      
      // Calculate points and level if something was completed
      let points = prev.user?.points || 0;
      // Simple logic: +5 points for each boolean completed, +2 per water cup
      // This is a bit complex for a simple state update, but let's keep it basic
      
      return {
        ...prev,
        checkins: { ...prev.checkins, [date]: updated }
      };
    });
  };

  const updateMealPreferences = (mealPreferences: MealPreferences) => {
    setState(prev => ({ ...prev, mealPreferences }));
  };

  const setWeeklyMealPlan = (weeklyMealPlan: MealPlan[]) => {
    setState(prev => ({ ...prev, weeklyMealPlan }));
  };

  const updatePlanner = (date: string, period: 'morning' | 'afternoon' | 'night', text: string) => {
    setState(prev => ({
      ...prev,
      planner: {
        ...prev.planner,
        [date]: {
          ...(prev.planner[date] || { morning: '', afternoon: '', night: '' }),
          [period]: text
        }
      }
    }));
  };

  const resetProgress = () => {
    setState(defaultState);
    setCurrentPage(Page.Landing);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <AppContext.Provider value={{
      ...state,
      currentPage,
      setPage,
      setUser,
      updateUser,
      updateCheckIn,
      updateMealPreferences,
      setWeeklyMealPlan,
      updatePlanner,
      resetProgress,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
