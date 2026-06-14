export type DocumentStatus =
  | "draft"
  | "pending"
  | "approved";

export interface Document {
  id: string;
  title: string;
  content: string;
  status: DocumentStatus;
  createdAt: string;
}