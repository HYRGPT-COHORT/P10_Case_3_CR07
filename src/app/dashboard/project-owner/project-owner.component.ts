import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { User } from '../../models/user';
import { Project } from '../../models/project';
import { Issue } from '../../models/issue';
import { Router, RouterLink } from '@angular/router';
import { EnvironmentService } from '../../environment.service';

@Component({
  selector: 'app-project-owner',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './project-owner.component.html',
  styleUrls: ['./project-owner.component.css']
})
export class ProjectOwnerComponent implements OnInit {

  projects: Project[] = [];
  selectedProject!: Project;
  selectedProjectId: number | null = null;


  issues: Issue[] = [];
  filteredIssues: Issue[] = [];

  users: User[] = [];
  userMap: { [key: number]: User } = {};

  searchText: string = '';
  selectedAssignee: string = '';
  selectedPriority: string = '';

  user!: User;
  ownerId: number = Number(localStorage.getItem('userId'));

  constructor(private http: HttpClient, private env: EnvironmentService,private router: Router) {}

  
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

  onProjectChange() {
  this.selectedProject = this.projects.find(
    p => p.projectId == this.selectedProjectId
  )!;

  if (this.selectedProjectId) {
    this.loadIssues(this.selectedProjectId);
  }
}

  loadProjects() {
    this.http.get<Project[]>(`${this.env.apiBaseUrl}/projects/owner/${this.ownerId}`)
      .subscribe({
        next: res => {
          this.projects = res;
          if (this.projects.length > 0) {
  this.selectedProjectId = this.projects[0].projectId;
  this.onProjectChange();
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

  getUserName(userId: number) {
    return this.userMap[userId]?.name || 'Unknown';
  }

  getUserAvatar(userId: number) {
    return this.userMap[userId]?.profile || 'https://i.pravatar.cc/40';
  }

  applyFilters() {
    this.filteredIssues = this.issues.filter(issue => {
      const matchSearch = issue.summary?.toLowerCase().includes(this.searchText.toLowerCase()) ||
                          issue.description?.toLowerCase().includes(this.searchText.toLowerCase());
      const matchAssignee = this.selectedAssignee ? issue.assignee == Number(this.selectedAssignee) : true;
      const matchPriority = this.selectedPriority ? issue.priority === this.selectedPriority : true;
      return matchSearch && matchAssignee && matchPriority;
    });
  }

  getIssuesByStatus(status: string) {
    return this.filteredIssues.filter(i => i.status === status);
  }

  priorityBadgeClass(p: string) {
    switch (p) {
      case 'LOW': return 'bg-success';
      case 'MEDIUM': return 'bg-warning';
      case 'HIGH': return 'bg-danger';
      case 'CRITICAL': return 'bg-dark';
      default: return 'bg-secondary';
    }
  }

  goToDetails(id: number) {
    this.router.navigate(['/issue-detail', id]);
  }
}