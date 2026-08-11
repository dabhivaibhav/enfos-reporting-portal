export interface UserRow {
  userId: string;
  name: string;
  email: string;
  role: string;
  status: string;
  createdDate: string;
}

export interface DepartmentRow {
  departmentId: string;
  departmentName: string;
  manager: string;
  employeeCount: number;
  location: string;
}

export interface ProjectRow {
  projectId: string;
  projectName: string;
  department: string;
  owner: string;
  status: string;
  startDate: string;
  endDate: string | null;
}

export type ReportRow = UserRow | DepartmentRow | ProjectRow;
