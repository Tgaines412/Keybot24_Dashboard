
import React from 'react';
import type { Task } from '../types';

interface ChecklistItemProps {
  task: Task;
  onToggle: () => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ task, onToggle }) => {
  return (
    <div
      className="flex items-center p-3 bg-gray-900/70 rounded-lg cursor-pointer hover:bg-gray-700/50 transition-colors duration-200 border border-transparent hover:border-cyan-500/30"
      onClick={onToggle}
    >
      <div className="flex-shrink-0 w-6 h-6 mr-4 flex items-center justify-center border-2 rounded-md transition-all duration-200"
        style={{
          borderColor: task.completed ? '#22d3ee' : '#4b5563',
          backgroundColor: task.completed ? '#22d3ee' : 'transparent',
        }}
      >
        {task.completed && (
          <svg className="w-4 h-4 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        )}
      </div>
      <span className={`flex-1 text-gray-300 transition-colors duration-200 ${task.completed ? 'line-through text-gray-500' : ''}`}>
        {task.text}
      </span>
    </div>
  );
};

export default ChecklistItem;
