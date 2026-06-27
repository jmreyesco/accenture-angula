import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks: Task[] = [];

  constructor() {
    this.loadTasks();
  }

  private loadTasks(): void {
    const tasksJson = localStorage.getItem('tasks');
    this.tasks = tasksJson ? JSON.parse(tasksJson) : [];
  }

  private saveTasks(): void {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  public getTasks(): Task[] {
    return this.tasks;
  }

  public addTask(task: Task): void {
    this.tasks.push(task);
    this.saveTasks();
  }

  public completeTask(taskId: number): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = true;
      this.saveTasks();
    }
  }

  public deleteTask(taskId: number): void {
    this.tasks = this.tasks.filter(t => t.id !== taskId);
    this.saveTasks();
  }

  public filterTasksByCategory(categoryId: number): Task[] {
    return this.tasks.filter(task => task.categoryId === categoryId);
  }
}