import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from 'src/app/core/models/task.model';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.scss'],
})
export class TaskItemComponent {
  @Input() task!: Task;
  @Output() complete = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();

  onComplete() {
    this.complete.emit(this.task);
  }

  onDelete() {
    this.delete.emit(this.task);
  }
}