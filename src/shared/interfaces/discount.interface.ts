import { Product } from './product.interface';

export interface Discount {
  id: string;
  name: string;
  value: number;
  createdAt: Date;
  startedAt: Date;
  endAt: Date;
  status: boolean;
  discountDetails: Discount_Detail[];
}

export interface Discount_Detail {
  id: string;
  discount: Discount;
  product: Product;
}
