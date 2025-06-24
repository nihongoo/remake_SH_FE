import { ApiResponse } from '../interface';
import { TableStatusType } from '../types/table.type';
import { TableCategory } from './table-category.interface';

export interface Table {
  id: string;
  name: string;
  categoryId: string;
  status: TableStatusType;
}
export interface TableWithTableCategory {
  id: string;
  name: string;
  status: string;
  category: TableCategory;
}



export interface TableBodyData {
  id: string;
  name: string;
  categoryId: string;
  status: string;
}
