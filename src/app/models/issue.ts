export interface Issue {
  issueId: number;
  assignee: number;
  createdOn: string;
  lastUpdated: string;
  projectId: number;
  description: string;
  summary: string;
  priority: string;
  status: string;
  createdBy: number;
  sprint: string;
  storyPoint: number;
  tags: string;
  type: string;
}