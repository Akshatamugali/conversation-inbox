export type Priority = "High" | "Medium" | "Low";

export type Status = "Waiting" | "Assigned" | "Resolved";

export interface Conversation {
  id: number;
  customerName: string;
  email: string;
  subject: string;
  message: string;
  priority: Priority;
  status: Status;
  timestamp: string;
  avatar: string;
}