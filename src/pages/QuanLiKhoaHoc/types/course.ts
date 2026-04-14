export enum Status {
  OPEN = "OPEN",
  CLOSED = "CLOSED",
  PAUSED = "PAUSED"
}

export interface Course {
  id: number;
  name: string;
  instructor: string;
  studentCount: number;
  description: string;
  status: Status;
}