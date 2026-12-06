export const candidateStatuses = ["New", "Screening", "Interview", "Offer", "On hold", "Rejected"] as const;
export type CandidateStatus = (typeof candidateStatuses)[number];
export type RoleStatus = "Open" | "On hold" | "Closed";
export type InterviewStatus = "Scheduled" | "Needs feedback" | "Completed" | "Cancelled";
export type Recommendation = "Strong yes" | "Yes" | "Hold" | "No" | "Not recorded";

export interface Role {
  id: string;
  title: string;
  department: string;
  location: string;
  openings: number;
  status: RoleStatus;
  hiringManager: string;
  recruiter: string;
  requiredSkills: string[];
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  location: string;
  source: string;
  roleId: string;
  status: CandidateStatus;
  score: number | null;
  skills: string[];
  nextAction: string;
  updatedAt: string;
}

export interface Interview {
  id: string;
  candidateId: string;
  roleId: string;
  date: string;
  time: string;
  format: "Video" | "In person" | "Phone";
  interviewer: string;
  status: InterviewStatus;
  recommendation: Recommendation;
  feedback: string;
}

export interface DemoData {
  candidates: Candidate[];
  roles: Role[];
  interviews: Interview[];
  createdAt: string;
}

export type PageKey = "dashboard" | "candidates" | "requisitions" | "screening" | "interviews" | "reports";
