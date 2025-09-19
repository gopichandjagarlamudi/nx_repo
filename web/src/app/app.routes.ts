import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login.component';
import { TasksComponent } from './pages/tasks.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: TasksComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
