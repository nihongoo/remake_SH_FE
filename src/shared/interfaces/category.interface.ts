export interface Category {
  id: string;
  name_en: string;
  name_vn: string;
  category?: Category;
  destination: undefined;
}

export interface GroupCategory extends Category {
  children?: Category[];
}

export interface CategoryList {
  categories: Category[];
}
