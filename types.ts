
import React from 'react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  tasks: Task[];
}
