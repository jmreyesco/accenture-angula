import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TaskService } from './core/services/task.service';
import { CategoryService } from './core/services/category.service';
import { TasksPage } from './pages/tasks/tasks.page';
import { CategoriesPage } from './pages/categories/categories.page';
import { TaskDetailPage } from './pages/task-detail/task-detail.page';
import { TaskItemComponent } from './shared/components/task-item/task-item.component';
import { CategoryItemComponent } from './shared/components/category-item/category-item.component';
import { CategoryFilterPipe } from './shared/pipes/category-filter.pipe';

@NgModule({
  declarations: [
    AppComponent,
    TasksPage,
    CategoriesPage,
    TaskDetailPage,
    TaskItemComponent,
    CategoryItemComponent,
    CategoryFilterPipe
  ],
  entryComponents: [],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule
  ],
  providers: [
    TaskService,
    CategoryService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }