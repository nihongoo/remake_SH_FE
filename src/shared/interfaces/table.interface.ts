import { TableCategoryType, TableStatusType } from "../types/table.type";

export interface Table {
  id: string;
  name: string;
  category: TableCategoryType;
  status: TableStatusType;
}
