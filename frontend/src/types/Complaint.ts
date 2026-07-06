export interface Complaint {

  complaintId: string;

  status: string;

  description: string;

  issue: string | null;

  department: string | null;

  priority: string | null;

  confidence: number | null;

  summary: string | null;

}