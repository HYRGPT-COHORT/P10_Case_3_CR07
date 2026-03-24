import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../services/issue.service';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { Project } from '../../models/project';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-edit-issue',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, SidebarComponent],
  templateUrl: './edit-issue.component.html',
  styleUrls: ['./edit-issue.component.css']
})
export class EditIssueComponent implements OnInit {

  issueForm!: FormGroup;
  users: User[] = [];
  issueId!: number;
  user!: User;
  projects: Project[] = [];
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private issueService: IssueService,
    private userService: UserService,
    private projectService: ProjectService,
    private router: Router
  ) {}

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

  ngOnInit(): void {
  this.issueId = Number(this.route.snapshot.paramMap.get('id'));
  this.user = JSON.parse(localStorage.getItem('user') || '{}');
  this.issueForm = this.fb.group({
  summary: ['', [
    Validators.required,
    Validators.minLength(5),
    Validators.maxLength(100)
  ]],
  projectId: ['', Validators.required],
  type: ['', Validators.required],
  priority: ['', Validators.required],
  description: ['', [
    Validators.required,
    Validators.minLength(10),
    Validators.maxLength(500)
  ]],
  assignee: ['', Validators.required],
  sprint: ['', [
    Validators.required,
    Validators.pattern('^[1-9][0-9]*$') // positive integer
  ]],
  status: ['', Validators.required],
  tags: [''],
 storyPoint: ['', [Validators.required, this.primeValidator]],
});
  this.loadUsers();
  this.loadIssue(); 
  this.loadProjects();
}

  loadUsers() {
    this.userService.getUsers().subscribe(res => this.users = res);
  }

  loadIssue() {
  this.issueService.getIssueById(this.issueId).subscribe(issue => {

    //PATCH instead of recreating form
    this.issueForm.patchValue({
      summary: issue.summary,
      projectId: issue.projectId,
      type: issue.type,
      priority: issue.priority,
      description: issue.description,
      assignee: issue.assignee,
      sprint: issue.sprint,
      status: issue.status,
      tags: issue.tags,
      storyPoint: issue.storyPoint
    });

  });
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

  loading = false;

  onSubmit() {
  if (this.issueForm.invalid) return;
  this.loading = true;

  console.log("Updating issue:", this.issueId);

  this.issueService.updateIssue(this.issueId, this.issueForm.value)
    .subscribe({
      next: (res) => {
        console.log("Update success:", res);
        this.loading = false;
        this.router.navigate(['/issue-detail', this.issueId]);
      },
      error: (err) => {
        console.error("Update failed:", err);
      }
    });
}

  resetForm() {
    this.loadIssue();
  }
}