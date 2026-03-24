import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue';
import { User } from '../../models/user';

@Component({
  selector: 'app-asignee-issue-details',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './asignee-issue-details.component.html',
  styleUrls: ['./asignee-issue-details.component.css']
})
export class AsigneeIssueDetailsComponent implements OnInit {

  issue!: Issue;            // single issue (details page)
  issues: Issue[] = [];     //array for counting

  user!: User;

  isStatusChanged = false;
  originalStatus = '';

  constructor(
    private route: ActivatedRoute,
    private issueService: IssueService
  ) {}

  ngOnInit(): void {

    //get logged-in user
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      this.user = JSON.parse(storedUser);
    }

    //get issue id from URL
    const id = Number(this.route.snapshot.paramMap.get('id'));

    //load single issue (for details page)
    this.issueService.getIssueById(id).subscribe(res => {
      this.issue = res;
      this.originalStatus = res.status;
    });

    //load all issues assigned to user (for count)
    this.issueService.getIssuesByAssigneeId(this.user.userId)
      .subscribe(res => {
        this.issues = res;
      });
  }

  //detect status change
  onStatusChange() {
    this.isStatusChanged = this.issue.status !== this.originalStatus;
  }

  //update status
  updateIssue() {
    this.issueService.updateIssue(this.issue.issueId!, this.issue)
      .subscribe(() => {
        this.originalStatus = this.issue.status;
        this.isStatusChanged = false;
      });
  }
}