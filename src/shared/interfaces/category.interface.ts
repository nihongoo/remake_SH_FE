export interface Category {
  id: string;
  name_en: string;
  name_vn: string;
  parentCategory: Category[];
}
