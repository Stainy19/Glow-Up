export interface User {
  name: string;
  email: string;
  level: number;
  points: number;
  streak: number;
  onboarded: boolean;
  goals: string[];
  photo?: string;
  transformationPhotos?: string[];
}

export interface CheckIn {
  date: string;
  water: number; // 0-8
  workout: boolean;
  food: boolean;
  beauty: boolean;
  gratitude: boolean;
  mindset: boolean;
  sleep: boolean;
  selfEsteem: boolean;
}

export interface MealPreferences {
  protein: string[];
  carb: string[];
  veggie: string[];
}

export interface MealPlan {
  breakfast: string;
  lunch: string;
  dinner: string;
  snack: string;
}

export interface AppState {
  user: User | null;
  checkins: Record<string, CheckIn>;
  mealPreferences: MealPreferences;
  weeklyMealPlan: MealPlan[];
  planner: Record<string, { morning: string; afternoon: string; night: string }>;
  tenDayProgress: number; // 0-10
}

export enum Page {
  Landing = 'landing',
  Login = 'login',
  Register = 'register',
  Onboarding = 'onboarding',
  Home = 'home',
  CheckIn = 'checkin',
  Plan = 'plan',
  Meal = 'meal',
  Planner = 'planner',
  Profile = 'profile',
}
