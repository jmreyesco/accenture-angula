import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task.model';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  styleUrls: ['./task-detail.page.scss'],
})
export class TaskDetailPage implements OnInit {
  task: Task | null = null;
  isEditMode: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit() {
    const taskId = this.route.snapshot.paramMap.get('id');
    if (taskId) {
      this.isEditMode = true;
      this.task = this.taskService.getTaskById(taskId);
    } else {
      this.task = { id: '', title: '', completed: false, categoryId: '' };
    }
  }

  saveTask() {
    if (this.isEditMode && this.task) {
      this.taskService.updateTask(this.task);
    } else if (this.task) {
      this.taskService.addTask(this.task);
    }
    this.router.navigate(['/tasks']);
  }

  deleteTask() {
    if (this.task) {
      this.taskService.deleteTask(this.task.id);
      this.router.navigate(['/tasks']);
    }
  }
}