import React, { useMemo } from 'react';
import { BarChart3, PieChart, TrendingUp, Target } from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';

export const Analytics: React.FC = () => {
  const { allTasks } = useTasks();

  const analytics = useMemo(() => {
    const now = new Date();
    const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const lastMonth = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Priority distribution
    const priorityStats = {
      High: allTasks.filter(t => t.priority === 'High').length,
      Medium: allTasks.filter(t => t.priority === 'Medium').length,
      Low: allTasks.filter(t => t.priority === 'Low').length,
    };

    // Status distribution
    const statusStats = {
      Completed: allTasks.filter(t => t.status === 'Completed').length,
      'In Progress': allTasks.filter(t => t.status === 'In Progress').length,
      Pending: allTasks.filter(t => t.status === 'Pending').length,
    };

    // Weekly activity
    const weeklyCompleted = allTasks.filter(task => 
      task.status === 'Completed' && 
      new Date(task.updatedAt) >= lastWeek
    ).length;

    const weeklyCreated = allTasks.filter(task => 
      new Date(task.createdAt) >= lastWeek
    ).length;

    // Monthly productivity
    const monthlyCompleted = allTasks.filter(task => 
      task.status === 'Completed' && 
      new Date(task.updatedAt) >= lastMonth
    ).length;

    const monthlyCreated = allTasks.filter(task => 
      new Date(task.createdAt) >= lastMonth
    ).length;

    // Completion rate
    const completionRate = allTasks.length > 0 
      ? Math.round((statusStats.Completed / allTasks.length) * 100) 
      : 0;

    // Average days to complete
    const completedTasks = allTasks.filter(t => t.status === 'Completed');
    const avgCompletionTime = completedTasks.length > 0
      ? Math.round(
          completedTasks.reduce((acc, task) => {
            const created = new Date(task.createdAt);
            const completed = new Date(task.updatedAt);
            return acc + Math.ceil((completed.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
          }, 0) / completedTasks.length
        )
      : 0;

    return {
      priorityStats,
      statusStats,
      weeklyCompleted,
      weeklyCreated,
      monthlyCompleted,
      monthlyCreated,
      completionRate,
      avgCompletionTime,
    };
  }, [allTasks]);

  const getPercentage = (value: number, total: number) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Analytics</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Insights into your productivity and task management
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Completion Rate
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {analytics.completionRate}%
              </p>
            </div>
            <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
              <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Weekly Completed
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {analytics.weeklyCompleted}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Avg. Completion Time
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {analytics.avgCompletionTime}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">days</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
              <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Tasks
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
                {allTasks.length}
              </p>
            </div>
            <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20">
              <PieChart className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Task Status Distribution
          </h3>
          <div className="space-y-4">
            {Object.entries(analytics.statusStats).map(([status, count]) => {
              const percentage = getPercentage(count, allTasks.length);
              const color = status === 'Completed' ? 'bg-green-500' :
                           status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-400';
              
              return (
                <div key={status}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {status}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`${color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Priority Distribution
          </h3>
          <div className="space-y-4">
            {Object.entries(analytics.priorityStats).map(([priority, count]) => {
              const percentage = getPercentage(count, allTasks.length);
              const color = priority === 'High' ? 'bg-red-500' :
                           priority === 'Medium' ? 'bg-orange-500' : 'bg-green-500';
              
              return (
                <div key={priority}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {priority} Priority
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {count} ({percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className={`${color} h-2 rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
          Activity Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              This Week
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Tasks Created</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {analytics.weeklyCreated}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Tasks Completed</span>
                <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                  {analytics.weeklyCompleted}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Productivity Rate</span>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {analytics.weeklyCreated > 0 
                    ? Math.round((analytics.weeklyCompleted / analytics.weeklyCreated) * 100)
                    : 0}%
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
              This Month
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Tasks Created</span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {analytics.monthlyCreated}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Tasks Completed</span>
                <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                  {analytics.monthlyCompleted}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Productivity Rate</span>
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {analytics.monthlyCreated > 0 
                    ? Math.round((analytics.monthlyCompleted / analytics.monthlyCreated) * 100)
                    : 0}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};