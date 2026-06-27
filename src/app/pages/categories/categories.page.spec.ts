import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CategoriesPage } from './categories.page';
import { CategoryService } from '../../core/services/category.service';
import { of } from 'rxjs';

describe('CategoriesPage', () => {
  let component: CategoriesPage;
  let fixture: ComponentFixture<CategoriesPage>;
  let categoryService: jasmine.SpyObj<CategoryService>;

  beforeEach(async () => {
    const categoryServiceSpy = jasmine.createSpyObj('CategoryService', ['getCategories', 'addCategory', 'editCategory', 'deleteCategory']);

    await TestBed.configureTestingModule({
      declarations: [ CategoriesPage ],
      providers: [
        { provide: CategoryService, useValue: categoryServiceSpy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoriesPage);
    component = fixture.componentInstance;
    categoryService = TestBed.inject(CategoryService) as jasmine.SpyObj<CategoryService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load categories on init', () => {
    const categories = [{ id: 1, name: 'Work' }, { id: 2, name: 'Personal' }];
    categoryService.getCategories.and.returnValue(of(categories));

    component.ngOnInit();

    expect(component.categories).toEqual(categories);
    expect(categoryService.getCategories).toHaveBeenCalled();
  });

  it('should add a category', () => {
    const newCategory = { id: 3, name: 'Shopping' };
    categoryService.addCategory.and.returnValue(of(newCategory));

    component.addCategory(newCategory.name);

    expect(categoryService.addCategory).toHaveBeenCalledWith(newCategory.name);
  });

  it('should edit a category', () => {
    const updatedCategory = { id: 1, name: 'Work Updated' };
    categoryService.editCategory.and.returnValue(of(updatedCategory));

    component.editCategory(updatedCategory.id, updatedCategory.name);

    expect(categoryService.editCategory).toHaveBeenCalledWith(updatedCategory.id, updatedCategory.name);
  });

  it('should delete a category', () => {
    const categoryId = 1;
    categoryService.deleteCategory.and.returnValue(of(null));

    component.deleteCategory(categoryId);

    expect(categoryService.deleteCategory).toHaveBeenCalledWith(categoryId);
  });
});