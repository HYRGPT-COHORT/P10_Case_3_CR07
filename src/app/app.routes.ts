import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './auth/signup/signup.component';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './auth.guard';
import { ProjectOwnerComponent } from './dashboard/project-owner/project-owner.component';
import { roleGuard } from './role.guard';
import { AssigneeDashboardComponent } from './dashboard/assignee-dashboard/assignee-dashboard.component';
import { CreateProjectComponent } from './pages/create-project/create-project.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  {path: 'project-owner', loadComponent: () => import('./dashboard/project-owner/project-owner.component').then(m => m.ProjectOwnerComponent), canActivate: [authGuard, roleGuard], data: { role: '0' } },
  {path: 'assignee-dashboard', loadComponent: () => import('./dashboard/assignee-dashboard/assignee-dashboard.component').then(m => m.AssigneeDashboardComponent), canActivate: [authGuard, roleGuard], data: { role: '1' } },
  { path: 'create-project', loadComponent: () => import('./pages/create-project/create-project.component').then(m => m.CreateProjectComponent), canActivate: [authGuard, roleGuard], data: { role: '0' } },
  { path: 'create-issue', loadComponent: () => import('./pages/create-issue/create-issue.component').then(m => m.CreateIssueComponent), canActivate: [authGuard, roleGuard], data: { role: '0' } },
  {path: 'issue-detail/:id', loadComponent: () => import('./pages/issue-detail/issue-detail.component').then(m => m.IssueDetailComponent)},
  {path: 'edit-issue/:id',loadComponent: () => import('./pages/edit-issue/edit-issue.component').then(m => m.EditIssueComponent)},
  {path: 'asignee-issue-details/:id', loadComponent: () => import('./pages/asignee-issue-details/asignee-issue-details.component').then(m => m.AsigneeIssueDetailsComponent)},
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }