import { Product } from './product.interface';
import { Table } from './table.interface';
import { User } from './user.interface';
import { CheckType, OrderDetailType, PaymentType } from '../types/order.type';
import { ApiResponse } from '../interface';



export interface Order {
  id: string;
  table: Table;
  user: User;
  customerId: string;
  totalPrice: number;
  finalPrice: number;
  discountPrice: number;
  coupon: number;
  paymentMethod: PaymentType;
  createdAt: Date;
  paymentedAt: Date;
  completedAt: Date;
  status: CheckType;
  orderDetails: OrderDetail2[];
  note?: string;
}

export interface OrderDetail {
  id: string;
  orderId: string;
  product: Product;
  quantity: number;
  discount?: number;
  totalPrice: number;
  note?: string;
  status: OrderDetailType;
  destination: undefined;
  created_at: Date;
  remaining: number;
}
export interface OrderDetail2 {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  discount?: number;
  totalPrice: number;
  note?: string;
  status: OrderDetailType;
  destination?: string;
  created_at: Date;
  remaining: number;
  productNameEn: string;
  productNameVn: string;
  productPrice: number;
}

export interface OrderBodyData {
  id: string;
  tableId: string;
  userId: string;
  totalPrice: number;
  discountPrice: number;
  coupon: number;
  finalPrice: number;
  paymentMethod: PaymentType;
  createdAt: Date;
  paymentedAt: Date;
  completedAt: Date;
  status: CheckType;
  customerId: string;
  note?: string;
}

export interface OrderDetailBodyData {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  remaining: number;
  discount?: number;
  totalPrice: number;
  note?: string;
  status: OrderDetailType;
  created_at: Date;
}

export interface OrderDetailGroupBy {
  name: string;
  data: OrderDetail2[];
  quantity: number;
  time: string;
}

export interface TotalAndDiscount {
  totalPrice: number;
  discountPrice: number;

}
