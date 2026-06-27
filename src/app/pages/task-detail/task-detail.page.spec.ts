import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskDetailPage } from './task-detail.page';
import { TaskService } from '../../core/services/task.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('TaskDetailPage', () => {
  let component: TaskDetailPage;
  let fixture: ComponentFixture<TaskDetailPage>;
  let taskService: jasmine.SpyObj<TaskService>;
  let activatedRoute: ActivatedRoute;

  beforeEach(async () => {
    const taskServiceSpy = jasmine.createSpyObj('TaskService', ['getTask', 'updateTask']);
    activatedRoute = { params: of({ id: '1' }) } as ActivatedRoute;

    await TestBed.configureTestingModule({
      declarations: [TaskDetailPage],
      providers: [
        { provide: TaskService, useValue: taskServiceSpy },
        { provide: ActivatedRoute, useValue: activatedRoute }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailPage);
    component = fixture.componentInstance;
    taskService = TestBed.inject(TaskService) as jasmine.SpyObj<TaskService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load task details on init', () => {
    const task = { id: '1', title: 'Test Task', completed: false };
    taskService.getTask.and.returnValue(of(task));

    component.ngOnInit();

    expect(taskService.getTask).toHaveBeenCalledWith('1');
    expect(component.task).toEqual(task);
  });

  it('should update task', () => {
    const task = { id: '1', title: 'Updated Task', completed: true };
    component.task = task;

    component.updateTask();

    expect(taskService.updateTask).toHaveBeenCalledWith(task);
  });
});