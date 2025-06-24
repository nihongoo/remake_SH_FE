import { ApiResponse } from '../interface';
import { Category } from './category.interface';
import { Discount_Detail } from './discount.interface';

export interface Product {
  id: string;
  name_en: string;
  name_vn: string;
  description_en?: string;
  description_vn?: string;
  price: number;
  unit?: number;
  weight?: string;
  image?: string;
  status: boolean;
  category: Category;
}



export interface Product_Category {
  id: string;
  product: Product;
  category: Category;
}

export interface ProductList {
  products: Product[];
}

export interface IProduct {
  name_en: string;
  name_vn: string;
  description_en?: string;
  description_vn?: string;
  price: number;
  unit?: number;
  weight?: string;
  image?: string;
  status: boolean;
  categoryId: string; 
}
