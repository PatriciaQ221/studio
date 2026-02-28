export interface SubTask {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
}

export interface Task {
  id: string;
  title: string;
  details?: string;
  completed: boolean;
  createdAt: number;
  subTasks?: SubTask[];
}

export type TaskFilter = 'all' | 'active' | 'completed';

export interface ITaskRepository {
  getTasks(): Promise<Task[]>;
  addTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task>;
  toggleTask(id: string): Promise<void>;
  deleteTask(id: string): Promise<void>;
  updateTask(id: string, updates: Partial<Task>): Promise<void>;
}