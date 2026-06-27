import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private categories: Category[] = [];

  constructor() {
    this.loadCategories();
  }

  private loadCategories(): void {
    const storedCategories = localStorage.getItem('categories');
    this.categories = storedCategories ? JSON.parse(storedCategories) : [];
  }

  private saveCategories(): void {
    localStorage.setItem('categories', JSON.stringify(this.categories));
  }

  getCategories(): Category[] {
    return this.categories;
  }

  addCategory(name: string): void {
    const newCategory: Category = { id: this.generateId(), name };
    this.categories.push(newCategory);
    this.saveCategories();
  }

  editCategory(id: string, name: string): void {
    const category = this.categories.find(cat => cat.id === id);
    if (category) {
      category.name = name;
      this.saveCategories();
    }
  }

  deleteCategory(id: string): void {
    this.categories = this.categories.filter(cat => cat.id !== id);
    this.saveCategories();
  }

  private generateId(): string {
    return (Math.random() * 100000).toString(36).substring(2, 15);
  }
}