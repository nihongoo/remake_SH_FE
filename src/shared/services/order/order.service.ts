import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ListOrderResponse,
  Order,
  OrderBodyData,
  OrderDetail,
  OrderDetailBodyData,
  OrderDetailResponse,
  OrderResponse,
  TotalAndDiscount,
} from '../../interfaces/order.interface';
import { Observable } from 'rxjs';
import { api } from '../../api';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private httpService: HttpClient) {}

  getOderObservable(): Observable<ListOrderResponse> {
    return this.httpService.get<ListOrderResponse>(
      api.apiUrl + api.type.order + api.method.findByStatus + `/UNCHECKED`,
    );
  }
  getOderByIdObservable(id: string): Observable<OrderResponse> {
    return this.httpService.get<OrderResponse>(
      api.apiUrl + api.type.order + api.method.findById + '/' + id,
    );
  }

  createOrder(order: OrderBodyData): Observable<OrderResponse> {
    return this.httpService.post<OrderResponse>(
      api.apiUrl + api.type.order + api.method.create,
      order,
    );
  }

  updateOrder(order: Order): Observable<Order> {
    return this.httpService.put<Order>(
      api.apiUrl + api.type.order + api.method.update + '/' + order.id,
      order,
    );
  }

  updateOrderById(
    id: string,
    orderBody: OrderBodyData,
  ): Observable<OrderResponse> {
    return this.httpService.put<OrderResponse>(
      api.apiUrl + api.type.order + api.method.update + '/' + id,
      orderBody,
    );
  }

  getOrderDetail(orderId: string): Observable<OrderDetailResponse> {
    return this.httpService.get<OrderDetailResponse>(
      api.apiUrl +
        api.type.orderDetail +
        api.method.findByOrderId +
        '/' +
        orderId,
    );
  }

  getOrderByTableId(tableId: string): Observable<ListOrderResponse> {
    return this.httpService.get<ListOrderResponse>(
      api.apiUrl +
        api.type.order +
        api.method.findByTableAndStatus +
        '/' +
        tableId +
        '/UNCHECKED',
    );
  }

  getOneOrderByTableId(tableId: string): Observable<OrderResponse> {
    return this.httpService.get<OrderResponse>(
      api.apiUrl +
      api.type.order +
      api.method.findOneByTableAndStatus +
      '/' +
      tableId +
      '/UNCHECKED',
    );
  }

  updateOrderDetail(
    orderDetailId: string,
    orderDetailBody: OrderDetailBodyData,
  ): Observable<OrderDetailResponse> {
    return this.httpService.put<OrderDetailResponse>(
      api.apiUrl +
        api.type.orderDetail +
        api.method.update +
        '/' +
        orderDetailId,
      orderDetailBody,
    );
  }

  deleteOrderDetail(orderDetailId: string): Observable<OrderDetailResponse> {
    return this.httpService.delete<OrderDetailResponse>(
      api.apiUrl +
        api.type.orderDetail +
        api.method.delete +
        '/' +
        orderDetailId,
    );
  }

  getAllOrderDetailByStatus(): Observable<OrderDetailResponse> {
    return this.httpService.get<OrderDetailResponse>(
      api.apiUrl +
        api.type.orderDetail +
        api.method.findByStatus +
        '/PROCESSING',
    );
  }

  createOrderDetail(
    orderDetailList: OrderDetailBodyData[],
  ): Observable<OrderDetailResponse> {
    return this.httpService.post<OrderDetailResponse>(
      api.apiUrl + api.type.orderDetail + api.method.create,
      orderDetailList,
    );
  }

  getTotalPrice(id: string): Observable<TotalAndDiscount> {
    return this.httpService.get<TotalAndDiscount>(
      api.apiUrl + api.type.orderDetail + '/' + 'getTotalPrice' + '/' + id,
    );
  }
}
