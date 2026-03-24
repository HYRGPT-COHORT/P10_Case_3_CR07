import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../models/issue';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';

@Component({
  selector: 'app-issue-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent],
  templateUrl: './issue-detail.component.html',
  styleUrls: ['./issue-detail.component.css']
})
export class IssueDetailComponent implements OnInit {

  issue!: Issue;
  user: any;

  constructor(
    private route: ActivatedRoute,
    private issueService: IssueService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.issueService.getIssueById(id).subscribe(res => {
      this.issue = res;
    });

    this.user = JSON.parse(localStorage.getItem('user') || '{}');
  }

  goToEdit() {
    this.router.navigate(['/edit-issue', this.issue.issueId]);
  }
}