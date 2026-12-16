export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  companyName?: string;
}

export interface AuditSummary {
  id: string;
  targetUrl: string;
  status: 'QUEUED' | 'CRAWLING' | 'AUDITING' | 'COMPLETED' | 'FAILED';
  overallScore: number | null;
  pagesCrawled: number;
  criticalIssuesCount: number;
  createdAt: string;
}