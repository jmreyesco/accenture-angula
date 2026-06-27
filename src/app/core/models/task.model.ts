export interface Task {
  id: string;
  title: string;
  completed: boolean;
  categoryId?: string; // Optional, as a task may not belong to a category
  createdAt: Date;
  updatedAt: Date;
}