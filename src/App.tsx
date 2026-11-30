import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { WorkspaceProvider, useWorkspace } from './context/WorkspaceContext';
import { MarketingWebsite } from './marketing/MarketingWebsite';
import { AppShell } from './app/AppShell';
import { OverviewScreen } from './app/screens/OverviewScreen';
import { GrowthGraphScreen } from './app/screens/GrowthGraphScreen';
import { CareerScreen } from './app/screens/CareerScreen';
import { SkillsScreen } from './app/screens/SkillsScreen';
import { LearnScreen } from './app/screens/LearnScreen';
import { MentorScreen } from './app/screens/MentorScreen';
import { PracticeScreen } from './app/screens/PracticeScreen';
import { AssessmentScreen } from './app/screens/AssessmentScreen';
import { ProjectsScreen } from './app/screens/ProjectsScreen';
import { PortfolioScreen } from './app/screens/PortfolioScreen';
import { RoadmapScreen } from './app/screens/RoadmapScreen';
import { AnalyticsScreen } from './app/screens/AnalyticsScreen';
import { SettingsScreen } from './app/screens/SettingsScreen';

const AppRouter: React.FC = () => {
  const { mode, screen } = useWorkspace();

  if (mode === 'marketing') {
    return <MarketingWebsite />;
  }

  const renderScreen = () => {
    switch (screen) {
      case 'overview':
        return <OverviewScreen />;
      case 'growth':
        return <GrowthGraphScreen />;
      case 'career':
        return <CareerScreen />;
      case 'skills':
        return <SkillsScreen />;
      case 'learn':
        return <LearnScreen />;
      case 'mentor':
        return <MentorScreen />;
      case 'practice':
        return <PracticeScreen />;
      case 'assessment':
        return <AssessmentScreen />;
      case 'projects':
        return <ProjectsScreen />;
      case 'portfolio':
        return <PortfolioScreen />;
      case 'roadmap':
        return <RoadmapScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <OverviewScreen />;
    }
  };

  return <AppShell>{renderScreen()}</AppShell>;
};

export function App() {
  return (
    <ThemeProvider>
      <WorkspaceProvider>
        <AppRouter />
      </WorkspaceProvider>
    </ThemeProvider>
  );
}

export default App;
