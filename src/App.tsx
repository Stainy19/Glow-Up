/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './hooks/useApp';
import { Page } from './types';
import { Layout } from './components/Layout';
import { Landing } from './components/Landing';
import { Register } from './components/Register';
import { Onboarding } from './components/Onboarding';
import { Home } from './components/Home';
import { CheckInPage } from './components/CheckInPage';
import { TenDayPlan } from './components/TenDayPlan';
import { MealPlanner } from './components/MealPlanner';
import { PlannerPage } from './components/PlannerPage';
import { ProfilePage } from './components/ProfilePage';

const AppContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case Page.Landing: return <Landing />;
      case Page.Register: return <Register />;
      case Page.Login: return <Register />; // For demo, login = register
      case Page.Onboarding: return <Onboarding />;
      case Page.Home: return <Home />;
      case Page.CheckIn: return <CheckInPage />;
      case Page.Plan: return <TenDayPlan />;
      case Page.Meal: return <MealPlanner />;
      case Page.Planner: return <PlannerPage />;
      case Page.Profile: return <ProfilePage />;
      default: return <Home />;
    }
  };

  return <Layout>{renderPage()}</Layout>;
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
