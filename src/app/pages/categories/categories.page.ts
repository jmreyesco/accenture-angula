import { Component, OnInit } from '@angular/core';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  styleUrls: ['./categories.page.scss'],
})
export class CategoriesPage implements OnInit {
  categories: Category[] = [];
  newCategoryName: string = '';

  constructor(private categoryService: CategoryService) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categories = this.categoryService.getCategories();
  }

  addCategory() {
    if (this.newCategoryName.trim()) {
      this.categoryService.addCategory({ name: this.newCategoryName });
      this.newCategoryName = '';
      this.loadCategories();
    }
  }

  editCategory(category: Category) {
    const updatedName = prompt('Edit category name:', category.name);
    if (updatedName && updatedName.trim()) {
      this.categoryService.updateCategory({ ...category, name: updatedName });
      this.loadCategories();
    }
  }

  deleteCategory(category: Category) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.deleteCategory(category.id);
      this.loadCategories();
    }
  }
}