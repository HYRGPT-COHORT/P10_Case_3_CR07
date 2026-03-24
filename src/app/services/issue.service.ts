import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Issue } from '../models/issue';
import { EnvironmentService } from '../environment.service';

@Injectable({
  providedIn: 'root'
})

export class IssueService {

  private baseUrl: string;

  constructor(private http: HttpClient, private env: EnvironmentService) {
    this.baseUrl = this.env.apiBaseUrl + '/issues';
  }

  createIssue(issue: Issue): Observable<any> {
    return this.http.post(`${this.baseUrl}`, issue);
  }

  getIssuesByProject(projectId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/project/${projectId}`);
  }

  getIssueById(issueId: number): Observable<Issue> {
    return this.http.get<Issue>(`${this.baseUrl}/${issueId}`);
  }

  updateIssue(issueId: number, issue: Issue): Observable<any> {
    return this.http.put(`${this.baseUrl}/${issueId}`, issue);
  }

  getIssuesByAssigneeId(assigneeId: number): Observable<Issue[]> {
    return this.http.get<Issue[]>(`${this.baseUrl}/assignee/${assigneeId}`);
  }
}