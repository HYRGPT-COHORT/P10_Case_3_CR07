import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';
import { Project } from '../../models/project';
import { User } from '../../models/user';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-create-project',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, HttpClientModule,RouterLink, SidebarComponent],
  templateUrl: './create-project.component.html',
  styleUrls: ['./create-project.component.css']
})
export class CreateProjectComponent implements OnInit {

  projectForm!: FormGroup;
  users: User[] = [];

  submitted = false;
  loading = false;
  errorMessage = '';

  user!: User;
  projects: Project[] = [];
  issues: any[] = [];

  ownerId = Number(localStorage.getItem('userId'));

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadUsers();
    this.loadUser();
  }

  initForm() {
    this.projectForm = this.fb.group({
      projectName: [
        '',
        [
          Validators.required,
          Validators.maxLength(150),
          Validators.pattern(/^[a-zA-Z0-9\s\-\/|.]+$/)
        ]
      ],
      projectOwnerId: ['', Validators.required],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required]
    }, { validators: this.dateValidator });
  }

  get f() {
    return this.projectForm.controls;
  }

  dateValidator(group: FormGroup) {
  const start = group.get('startDate')?.value;
  const end = group.get('endDate')?.value;

  if (!start || !end) return null;

  return new Date(end) < new Date(start)
    ? { dateInvalid: true }
    : null;
}

  loadUsers() {
    this.userService.getUsers().subscribe(res => {
      this.users = res;
    });
  }

  loadUser() {
    this.userService.getUserById(this.ownerId).subscribe(res => {
      this.user = res;
    });
  }

  onSubmit() {
    this.submitted = true;

    if (this.projectForm.invalid) return;

    this.loading = true;
    this.errorMessage = '';

    const payload: Project = this.projectForm.value;

    this.projectService.createProject(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/project-owner']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err?.error?.message || 'Project creation failed';
      }
    });
  }

  resetForm() {
    this.submitted = false;
    this.projectForm.reset();
  }
}