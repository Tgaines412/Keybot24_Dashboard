
import React from 'react';
import ProgressBar from './ProgressBar';

interface HeaderProps {
  title: string;
  progress: number;
  completedTasks: number;
  totalTasks: number;
}

const Header: React.FC<HeaderProps> = ({ title, progress, completedTasks, totalTasks }) => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {title}
        </h1>
        <div className="flex items-center gap-2 text-sm font-medium text-cyan-400 bg-cyan-900/50 px-3 py-1 rounded-full">
          <span>{completedTasks} / {totalTasks}</span>
          <span>Tasks Completed</span>
        </div>
      </div>
      <div className="mt-5">
        <ProgressBar progress={progress} />
      </div>
    </header>
  );
};

export default Header;
