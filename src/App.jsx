import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { SystemChecker } from './components/SystemChecker';
import { UpgradeAdvisor } from './components/UpgradeAdvisor';
import { GameRecommendations } from './components/GameRecommendations';
import { Navigation } from './components/Navigation';

function App() {
  const [currentView, setCurrentView] = useState('checker');
  const [userSpecs, setUserSpecs] = useState({
    cpu: '',
    gpu: '',
    ram: '',
    os: '',
    storageType: 'SSD'
  });

  const renderCurrentView = () => {
    switch (currentView) {
      case 'checker':
        return <SystemChecker userSpecs={userSpecs} setUserSpecs={setUserSpecs} />;
      case 'upgrade':
        return <UpgradeAdvisor userSpecs={userSpecs} />;
      case 'recommendations':
        return <GameRecommendations userSpecs={userSpecs} />;
      default:
        return <SystemChecker userSpecs={userSpecs} setUserSpecs={setUserSpecs} />;
    }
  };

  return (
    <AppShell>
      <Navigation currentView={currentView} setCurrentView={setCurrentView} />
      <div className="animate-fade-in">
        {renderCurrentView()}
      </div>
    </AppShell>
  );
}

export default App;