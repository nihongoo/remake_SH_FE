import { Category } from "./category.interface";
import {Discount_Detail} from "./discount.interface";

export interface Product {
  id: string;
  name_en: string;
  name_vn: string;
  description_en: string;
  description_vn: string;
  category: Product_Category;
  price: number;
  unit: number;
  weight: string;
  image: string;
  status: boolean;
  discountDetails: Discount_Detail[];
}

export interface Product_Category {
  id: string;
  product: Product[];
  category: Category[];
}

