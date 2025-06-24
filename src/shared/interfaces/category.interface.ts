import { ApiResponse } from "../interface";

export interface Category {
  id: string;
  name_en: string;
  name_vn: string;
  category?: Category;
  destination: undefined;
  index: number;
}

export interface CategoryFormat {
  id: string;
  name_en: string;
  name_vn: string;
  category: CategoryFormat[];
  destination?: undefined;
  parentId?: undefined;
  index: number;
}

export interface GroupCategory extends Category {
  children?: Category[];
}

export interface CategoryList {
  categories: Category[];
}

