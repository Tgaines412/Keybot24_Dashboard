
import React, { useState, useMemo, useCallback } from 'react';
import { Section } from './types';
import Header from './components/Header';
import ChecklistSection from './components/ChecklistSection';
import { initialChecklistData } from './constants';


const App: React.FC = () => {
  const [checklistData, setChecklistData] = useState<Section[]>(initialChecklistData);

  const handleToggleTask = useCallback((sectionId: string, taskId: string) => {
    setChecklistData(prevData =>
      prevData.map(section => {
        if (section.id === sectionId) {
          return {
            ...section,
            tasks: section.tasks.map(task => {
              if (task.id === taskId) {
                return { ...task, completed: !task.completed };
              }
              return task;
            }),
          };
        }
        return section;
      })
    );
  }, []);

  const { totalTasks, completedTasks, overallProgress } = useMemo(() => {
    let total = 0;
    let completed = 0;
    checklistData.forEach(section => {
      total += section.tasks.length;
      completed += section.tasks.filter(task => task.completed).length;
    });
    return {
      totalTasks: total,
      completedTasks: completed,
      overallProgress: total > 0 ? (completed / total) * 100 : 0,
    };
  }, [checklistData]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <Header 
          title="FINAL PRE-LAUNCH CHECKLIST" 
          progress={overallProgress}
          completedTasks={completedTasks}
          totalTasks={totalTasks}
        />
        <main className="mt-8 space-y-6">
          {checklistData.map(section => (
            <ChecklistSection
              key={section.id}
              section={section}
              onToggleTask={handleToggleTask}
            />
          ))}
        </main>
      </div>
    </div>
  );
};

export default App;
