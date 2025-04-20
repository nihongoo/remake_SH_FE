import { ApiResponse } from "../interface";
import { TableCategoryType, TableStatusType } from "../types/table.type";

export interface Table {
  id: string;
  name: string;
  category: TableCategoryType;
  status: TableStatusType;
}

export interface TableResponse extends ApiResponse {
  data: Table;
}
