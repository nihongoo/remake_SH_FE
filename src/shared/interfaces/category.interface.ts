export interface Category {
  id: string;
  name_en: string;
  name_vn: string;
  parent?: Category;
}

export interface CategoryList {
  categories: Category[]
}
