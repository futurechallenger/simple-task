import { createContext, useContext, useState, ReactNode } from 'react';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'Done' | 'Not Done';
}

interface TaskContextType {
  tasks: Task[];
  setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
  getTaskById: (id: string) => Task | undefined;
  updateTaskStatus: (id: string, status: 'Done' | 'Not Done') => void;
  deleteTask: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext must be used within TaskProvider');
  }
  return context;
};

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);

  const getTaskById = (id: string) => {
    return tasks.find(task => task.id === id);
  };

  const updateTaskStatus = (id: string, status: 'Done' | 'Not Done') => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, setTasks, getTaskById, updateTaskStatus, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}
