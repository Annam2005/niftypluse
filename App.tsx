
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AlertsManager from './components/AlertsManager';
import DataExplorer from './components/DataExplorer';
import { useDarkMode } from './hooks/useDarkMode';

const App: React.FC = () => {
  const [isDarkMode, toggleDarkMode] = useDarkMode();
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const renderPage = () => {
    switch (route) {
      case '#/alerts':
        return <AlertsManager />;
      case '#/explorer':
        return <DataExplorer />;
      case '#/':
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen text-text-light dark:text-text-dark bg-background-light dark:bg-background-dark transition-colors duration-300">
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main className="p-4 sm:p-6 lg:p-8">
        {renderPage()}
      </main>
    </div>
  );
};

export default App;
