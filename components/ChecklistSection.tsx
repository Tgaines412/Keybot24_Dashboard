
import React, { useMemo } from 'react';
import type { Section } from '../types';
import ChecklistItem from './ChecklistItem';
import ProgressBar from './ProgressBar';

interface ChecklistSectionProps {
  section: Section;
  onToggleTask: (sectionId: string, taskId: string) => void;
}

const ChecklistSection: React.FC<ChecklistSectionProps> = ({ section, onToggleTask }) => {
  const { completedCount, totalCount, progress } = useMemo(() => {
    const total = section.tasks.length;
    const completed = section.tasks.filter(task => task.completed).length;
    return {
      completedCount: completed,
      totalCount: total,
      progress: total > 0 ? (completed / total) * 100 : 0,
    };
  }, [section.tasks]);

  return (
    <div className="bg-gray-800/60 backdrop-blur-sm p-6 rounded-2xl shadow-md border border-gray-700/50">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-3">
        <div className="flex items-center gap-4">
          <div className="text-cyan-400">{section.icon}</div>
          <h2 className="text-xl font-semibold text-white">{section.title}</h2>
        </div>
        <span className="text-sm font-medium text-gray-400">{completedCount} / {totalCount}</span>
      </div>
      <ProgressBar progress={progress} />
      <div className="mt-6 space-y-4">
        {section.tasks.map(task => (
          <ChecklistItem
            key={task.id}
            task={task}
            onToggle={() => onToggleTask(section.id, task.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default ChecklistSection;
