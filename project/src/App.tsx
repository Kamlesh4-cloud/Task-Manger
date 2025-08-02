import React, { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Overview } from './components/Dashboard/Overview';
import { TaskList } from './components/Tasks/TaskList';
import { CalendarView } from './components/Calendar/CalendarView';
import { Analytics } from './components/Analytics/Analytics';
import { Settings } from './components/Settings/Settings';
import { useTasks } from './hooks/useTasks';

const viewTitles = {
  home: 'Dashboard',
  tasks: 'Tasks',
  calendar: 'Calendar',
  analytics: 'Analytics',
  settings: 'Settings',
};

function App() {
  const [activeView, setActiveView] = useState('home');
  const { taskStats } = useTasks();

  const renderActiveView = () => {
    switch (activeView) {
      case 'home':
        return <Overview />;
      case 'tasks':
        return <TaskList />;
      case 'calendar':
        return <CalendarView />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <Settings />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView}
        taskStats={taskStats}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={viewTitles[activeView as keyof typeof viewTitles]} />
        
        <main className="flex-1 overflow-auto p-6">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}

export default App;