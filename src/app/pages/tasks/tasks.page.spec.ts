import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TasksPage } from './tasks.page';
import { TaskService } from '../../core/services/task.service';
import { of } from 'rxjs';

describe('TasksPage', () => {
  let component: TasksPage;
  let fixture: ComponentFixture<TasksPage>;
  let taskService: jasmine.SpyObj<TaskService>;

  beforeEach(async () => {
    const taskServiceSpy = jasmine.createSpyObj('TaskService', ['getTasks', 'addTask', 'completeTask', 'deleteTask']);

    await TestBed.configureTestingModule({
      declarations: [TasksPage],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TasksPage);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load tasks on init', () => {
    const tasks = [{ id: 1, title: 'Test Task', completed: false }];
    taskService.getTasks.and.returnValue(of(tasks));

    component.ngOnInit();

    expect(component.tasks).toEqual(tasks);
    expect(taskService.getTasks).toHaveBeenCalled();
  });

  it('should add a task', () => {
    const newTask = { id: 2, title: 'New Task', completed: false };
    taskService.addTask.and.returnValue(of(newTask));

    component.addTask(newTask.title);

    expect(taskService.addTask).toHaveBeenCalledWith(newTask.title);
    expect(component.tasks).toContain(newTask);
  });

  it('should complete a task', () => {
    const task = { id: 1, title: 'Test Task', completed: false };
    taskService.completeTask.and.returnValue(of(task));

    component.completeTask(task.id);

    expect(taskService.completeTask).toHaveBeenCalledWith(task.id);
    expect(task.completed).toBeTrue();
  });

  it('should delete a task', () => {
    const taskId = 1;
    taskService.deleteTask.and.returnValue(of(null));

    component.deleteTask(taskId);

    expect(taskService.deleteTask).toHaveBeenCalledWith(taskId);
    expect(component.tasks).not.toContain(taskId);
  });
});