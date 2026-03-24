import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { User } from '../../models/user';
import { Project } from '../../models/project';
import { Issue } from '../../models/issue';
import { HttpClient } from '@angular/common/http';
import { EnvironmentService } from '../../environment.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {

  projects: Project[] = [];
  selectedProject!: Project;

  issues: Issue[] = [];
  filteredIssues: Issue[] = [];

  users: User[] = [];
  userMap: { [key: number]: User } = {};

  searchText: string = '';
  selectedAssignee: string = '';
  selectedPriority: string = '';

  user!: User;
  ownerId: number = Number(localStorage.getItem('userId'));

  constructor(private http: HttpClient, private env: EnvironmentService) {}

  ngOnInit() {
    this.loadUserDetails();
    this.loadUsers();
    this.loadProjects();
  }

  loadUserDetails() {
    this.http.get<User>(`${this.env.apiBaseUrl}/users/${this.ownerId}`)
      .subscribe({
        next: res => this.user = res,
        error: () => this.user = {
          userId: this.ownerId,
          name: 'User',
          email: 'user@email.com',
          role: 1,
          password: '',
          profile: 'https://i.pravatar.cc/80'
        }
      });
  }

  loadUsers() {
    this.http.get<User[]>(`${this.env.apiBaseUrl}/users`)
      .subscribe({
        next: res => {
          this.users = res;
          res.forEach(u => this.userMap[u.userId] = u);
        }
      });
  }

  loadProjects() {
    this.http.get<Project[]>(`${this.env.apiBaseUrl}/projects/owner/${this.ownerId}`)
      .subscribe({
        next: res => {
          this.projects = res;
          if (this.projects.length > 0) {
            this.selectedProject = this.projects[0];
            this.loadIssues(this.selectedProject.projectId);
          }
        }
      });
  }

  loadIssues(projectId: number) {
    this.http.get<Issue[]>(`${this.env.apiBaseUrl}/issues/project/${projectId}`)
      .subscribe({
        next: res => {
          this.issues = res;
          this.filteredIssues = res;
        }
      });
  }
}