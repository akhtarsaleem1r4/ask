import { create } from 'zustand';

export interface Task {
  id: string;
  type: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  files: File[];
  resultUrl?: string;
  error?: string;
}

interface AppState {
  tasks: Task[];
  userPlan: 'free' | 'week' | 'monthly' | 'annual';
  isAuthenticated: boolean;
  addTask: (task: Omit<Task, 'id' | 'progress'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  removeTask: (id: string) => void;
  setUserPlan: (plan: 'free' | 'week' | 'monthly' | 'annual') => void;
  setAuthenticated: (auth: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  tasks: [],
  userPlan: 'free',
  isAuthenticated: false,
  
  addTask: (taskData) => set((state) => ({
    tasks: [...state.tasks, { ...taskData, id: crypto.randomUUID(), progress: 0 }]
  })),
  
  updateTask: (id, updates) => set((state) => ({
    tasks: state.tasks.map(task => task.id === id ? { ...task, ...updates } : task)
  })),
  
  removeTask: (id) => set((state) => ({
    tasks: state.tasks.filter(task => task.id !== id)
  })),
  
  setUserPlan: (plan) => set({ userPlan: plan }),
  setAuthenticated: (auth) => set({ isAuthenticated: auth }),
}));
