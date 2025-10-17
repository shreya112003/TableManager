'use client';
export interface Column {
  field: string;
  headerName: string;
}

export interface RowData {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
}
