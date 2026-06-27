import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Category } from 'src/app/core/models/category.model';

@Component({
  selector: 'app-category-item',
  templateUrl: './category-item.component.html',
  styleUrls: ['./category-item.component.scss'],
})
export class CategoryItemComponent {
  @Input() category!: Category;
  @Output() edit = new EventEmitter<Category>();
  @Output() delete = new EventEmitter<number>();

  onEdit() {
    this.edit.emit(this.category);
  }

  onDelete() {
    this.delete.emit(this.category.id);
  }
}