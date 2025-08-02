import React, { useState } from 'react';
import { Save, Download, Upload, Trash2, Settings as SettingsIcon } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { useTheme } from '../../hooks/useTheme';

export const Settings: React.FC = () => {
  const { allTasks } = useTasks();
  const { isDark, toggleTheme } = useTheme();
  const [exportSuccess, setExportSuccess] = useState(false);
  const [importSuccess, setImportSuccess] = useState(false);

  const handleExportData = () => {
    const dataToExport = {
      tasks: allTasks,
      exportDate: new Date().toISOString(),
      version: '1.0',
    };

    const dataStr = JSON.stringify(dataToExport, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `taskflow-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 3000);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target?.result as string);
        if (importedData.tasks && Array.isArray(importedData.tasks)) {
          localStorage.setItem('taskManager_tasks', JSON.stringify(importedData.tasks));
          setImportSuccess(true);
          setTimeout(() => {
            setImportSuccess(false);
            window.location.reload();
          }, 2000);
        } else {
          alert('Invalid file format. Please select a valid TaskFlow backup file.');
        }
      } catch (error) {
        alert('Error reading file. Please make sure it\'s a valid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
      localStorage.removeItem('taskManager_tasks');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Manage your preferences and data
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <SettingsIcon className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Preferences
            </h3>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Dark Mode
                </label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Toggle between light and dark themes
                </p>
              </div>
              <button
                onClick={toggleTheme}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isDark ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isDark ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Application Info
              </h4>
              <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex justify-between">
                  <span>Version</span>
                  <span>1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Tasks</span>
                  <span>{allTasks.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Storage Used</span>
                  <span>{Math.round(JSON.stringify(allTasks).length / 1024)} KB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <Save className="w-6 h-6 text-gray-600 dark:text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Data Management
            </h3>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Export Data
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                Download a backup of all your tasks and settings
              </p>
              <button
                onClick={handleExportData}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export Data</span>
              </button>
              {exportSuccess && (
                <p className="text-green-600 dark:text-green-400 text-sm mt-2">
                  ✓ Data exported successfully!
                </p>
              )}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Import Data
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                Restore tasks from a previous backup
              </p>
              <div className="relative">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportData}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <Upload className="w-4 h-4" />
                  <span>Import Data</span>
                </button>
              </div>
              {importSuccess && (
                <p className="text-green-600 dark:text-green-400 text-sm mt-2">
                  ✓ Data imported successfully! Refreshing...
                </p>
              )}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Clear All Data
              </h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                Permanently remove all tasks and reset the application
              </p>
              <button
                onClick={handleClearAllData}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All Data</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
          About TaskFlow
        </h3>
        <p className="text-blue-800 dark:text-blue-200 text-sm leading-relaxed">
          TaskFlow is a modern task management application built with React and Tailwind CSS. 
          It helps you stay organized and productive by providing a clean, intuitive interface 
          for managing your daily tasks and long-term projects. All your data is stored locally 
          in your browser for privacy and offline access.
        </p>
      </div>
    </div>
  );
};