import { Product } from "./product.interface";
import { Table } from "./table.interface";
import { User } from "./user.interface";
import {CheckType, OrderDetailType, PaymentType} from "../types/order.type";

export interface Order {
  id: string;
  table: Table;
  user: User;
  totalPrice: number;
  finalPrice: number;
  paymentType: PaymentType;
  createAt: Date;
  paymentAt: Date;
  completeAt: Date;
  status: CheckType;
  orderDetails: Order_Detail[];
}

export interface Order_Detail {
  id: string;
  order: Order;
  products: Product[];
  quantity: number;
  discount: number;
  totalPrice: number;
  note: string;
  status: OrderDetailType;
}
