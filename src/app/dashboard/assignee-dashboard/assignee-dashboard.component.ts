import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue';
import { User } from '../../models/user';

@Component({
  selector: 'app-assignee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './assignee-dashboard.component.html',
  styleUrls: ['./assignee-dashboard.component.css']
})
export class AssigneeDashboardComponent implements OnInit {

  issues: Issue[] = [];
  filteredIssues: Issue[] = [];

  user!: User;
  searchText: string = '';

  constructor(
    private issueService: IssueService,
    private router: Router
  ) {}

  ngOnInit(): void {

    //get logged-in user
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }

    //load issues
    this.loadIssues();
  }

  loadIssues() {
    this.issueService.getIssuesByAssigneeId(this.user.userId)
      .subscribe(res => {
        this.issues = res;
        this.filteredIssues = res;
      });
  }

  //filter
  applyFilters() {
    const text = this.searchText.toLowerCase();

    this.filteredIssues = this.issues.filter(i =>
      i.summary?.toLowerCase().includes(text) ||
      i.description?.toLowerCase().includes(text)
    );
  }

  //group by status
  getIssuesByStatus(status: string) {
    return this.filteredIssues.filter(i => i.status === status);
  }

  //redirect to details
  goToDetails(id: number) {
    this.router.navigate(['/asignee-issue-details', id]);
  }
}