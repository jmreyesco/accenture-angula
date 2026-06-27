import { Component, OnInit } from '@angular/core';
import { TaskService } from 'src/app/core/services/task.service';
import { Task } from 'src/app/core/models/task.model';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
})
export class TasksPage implements OnInit {
  tasks: Task[] = [];
  categories: Category[] = [];
  selectedCategoryId: string | null = null;

  constructor(private taskService: TaskService, private categoryService: CategoryService) {}

  ngOnInit() {
    this.loadTasks();
    this.loadCategories();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasks();
  }

  loadCategories() {
    this.categories = this.categoryService.getCategories();
  }

  addTask(title: string, categoryId: string) {
    if (title) {
      this.taskService.addTask({ title, completed: false, categoryId });
      this.loadTasks();
    }
  }

  completeTask(taskId: string) {
    this.taskService.completeTask(taskId);
    this.loadTasks();
  }

  deleteTask(taskId: string) {
    this.taskService.deleteTask(taskId);
    this.loadTasks();
  }

  filterTasksByCategory() {
    return this.selectedCategoryId 
      ? this.tasks.filter(task => task.categoryId === this.selectedCategoryId) 
      : this.tasks;
  }
}