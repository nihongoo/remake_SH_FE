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

export interface  Order {
  id: string;
  table: Table;
  user: User;
  totalPrice: number;
  finalPrice: number;
  paymentMethod: PaymentType;
  createAt: Date;
  paymentedAt: Date;
  completeAt: Date;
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

export interface OrderDetailDataBody {

}
