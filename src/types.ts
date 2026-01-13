
export interface TableColumn {
  key: string;
  label: string;
  type: 'text' | 'number' | 'currency' | 'date' | 'percentage';
  placeholder?: string;
}

export interface FieldDefinition {
  key: string;
  label: string;
  type: 'text' | 'number' | 'currency' | 'date' | 'percentage' | 'textarea' | 'checklist' | 'table';
  placeholder?: string;
  options?: string[]; // For checklist items
  columns?: TableColumn[]; // For table fields
  maxRows?: number; // For table fields
  recommendationsKey?: string; // For saving custom dropdown options in tables (first column)
  readOnly?: boolean; // For auto-calculated fields
}

export interface SectionDefinition {
  title: string;
  fields: FieldDefinition[];
}

export interface CompanySchema {
  id: string;
  name: string;
  description: string;
  sections: SectionDefinition[];
}

export interface Submission {
  id: string;
  month: string; // Format: "YYYY-MM"
  companyId: string;
  submissionDate: string;
  data: Record<string, any>;
}

export interface User {
  id: string;
  username: string;
  fullName: string;
  role: 'ADMIN' | 'PIC' ;
  companyId: string; // 'ALL' for admin
  isAuthenticated?: boolean;
}
