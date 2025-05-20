import { ApiResponse } from '../interface';
import { TableCategoryType, TableStatusType } from '../types/table.type';

export interface Table {
  id: string;
  name: string;
  categoryId: string;
  status: TableStatusType;
}

export interface TableResponse extends ApiResponse {
  data: Table;
}

export interface TableBodyData {
  id: string;
  name: string;
  categoryId: string;
  status: string;
}
