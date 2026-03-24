import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-create-issue',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterLink,
    SidebarComponent
  ],
  templateUrl: './create-issue.component.html',
  styleUrls: ['./create-issue.component.css']
  
})
export class CreateIssueComponent implements OnInit {

  primeValidator(control: any) {
  const value = control.value;

  if (!value || value < 2) return { notPrime: true };

  for (let i = 2; i <= Math.sqrt(value); i++) {
    if (value % i === 0) {
      return { notPrime: true };
    }
  }

  return null;
}

  issueForm!: FormGroup;
  users: User[] = [];
  projects: Project[] = [];

  loading = false;
  submitted = false;
  errorMessage = '';

  user!: User;

  constructor(
    private fb: FormBuilder,
    private issueService: IssueService,
    private userService: UserService,
    private projectService: ProjectService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadUsers();
    this.loadLoggedInUser();
    this.loadProjects();
  }

  initForm() {
  this.issueForm = this.fb.group({
    summary: [
      '',
      [
        Validators.required,
        Validators.maxLength(150),
        Validators.pattern(/^[a-zA-Z0-9\s\-\/|.]+$/)
      ]
    ],
    description: [
      '',
      [Validators.maxLength(500)]
    ],
    type: ['', Validators.required],
    projectId: ['', Validators.required],
    priority: ['', Validators.required],
    assignee: ['', Validators.required],
    tags: ['', [Validators.maxLength(100)]],
    sprint: ['', [Validators.required, Validators.min(1)]],
    storyPoint: ['', [Validators.required, this.primeValidator]],
    status: ['TODO', Validators.required]
  });
}

  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (res) => {
        this.users = res;
      },
      error: () => {
        this.errorMessage = 'Failed to load users';
      }
    });
  }

  loadLoggedInUser() {
    const storedUser = localStorage.getItem('user');

    if (!storedUser || storedUser === 'undefined') {
      console.warn('No user found in localStorage');
      return;
    }

    try {
      this.user = JSON.parse(storedUser);
      console.log("Logged user:", this.user);
      this.loadProjects();
    } catch (e) {
      console.error("Invalid JSON in localStorage:", storedUser);
    }
  }

  loadProjects() {
    this.projectService.getProjectsByOwner(this.user.userId).subscribe({
      next: (res) => {
        this.projects = res;
      },
      error: () => {
        this.errorMessage = 'Failed to load projects';
      }
    });
  }

  onSubmit() {
    this.submitted = true;

    if (this.issueForm.invalid) {
      return;
    }

    this.loading = true;

    const payload: Issue = {
      ...this.issueForm.value,
      createdBy: this.user?.userId,
      createdOn: new Date(),
      lastUpdated: new Date()
    };

    console.log("Payload being sent:", payload);

    this.issueService.createIssue(payload).subscribe({
      next: (res) => {
        console.log("Issue created:", res);
        this.loading = false;

        this.router.navigate(['/issue-detail', res.issue.issueId]);
      },
      error: (err) => {
        console.error("Create issue failed:", err);
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Issue creation failed';
      }
    });
  }

  get f() {
    return this.issueForm.controls;
  }

  resetForm() {
    this.issueForm.reset({
      status: 'TODO'
    });
    this.submitted = false;
  }
}