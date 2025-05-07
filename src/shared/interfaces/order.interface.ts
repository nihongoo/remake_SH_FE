import { Product } from "./product.interface";
import { Table } from "./table.interface";
import { User } from "./user.interface";
import {CheckType, OrderDetailType, PaymentType} from "../types/order.type";
import { ApiResponse } from "./apiResponse.interface";

export interface ListOrderResponse extends ApiResponse{
  data: Order[];
}

export interface OrderResponse extends ApiResponse{
  data: Order;
}

export interface OrderDetailResponse extends ApiResponse {
  data: OrderDetail[];
}

export interface Order {
  id: string;
  table: Table;
  user: User;
  totalPrice: number;
  finalPrice: number;
  discountPrice: number;
  paymentMethod: PaymentType;
  createdAt: Date;
  paymentedAt: Date;
  completedAt: Date;
  status: CheckType;
  orderDetails: OrderDetail[];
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
}
 
export interface OrderBodyData {
  id: string;
  tableId: string;
  userId: string;
  totalPrice: number;
  discountPrice: number;
  finalPrice: number;
  paymentMethod: PaymentType;
  createdAt: Date;
  paymentedAt: Date;
  completedAt: Date;
  status: CheckType;
}

export interface OrderDetailBodyData{
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  discount?: number;
  totalPrice: number;
  note?: string;
  status: OrderDetailType;
}

export interface OrderDetailGroupBy{
  name: string;
  data: OrderDetail[];
  quantity: number;
}

export interface TotalAndDiscount extends ApiResponse{
  data: {
    totalPrice: number;
    discountPrice: number;
  }
}