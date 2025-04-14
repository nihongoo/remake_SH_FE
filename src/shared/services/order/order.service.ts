import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {ListOrderResponse, Order, OrderResponse} from '../../interfaces/order.interface';
import { Observable } from 'rxjs';
import {api} from "../../api";

@Injectable({
  providedIn: 'root'
})

export class OrderService {
  constructor(private httpService: HttpClient) {}

  getOderObservable(): Observable<ListOrderResponse>{
    return this.httpService.get<ListOrderResponse>(api.apiUrl + api.type.order + api.method.findByStatus)
  }
  getOderByIdObservable(id: string): Observable<OrderResponse> {

    return this.httpService.get<OrderResponse>(api.apiUrl + api.type.order + api.method.findById + `/${id}`);
  }

  createOrder(order: Order): Observable<Order> {
    return this.httpService.post<Order>(api.apiUrl + api.type.order + api.method.create, order);
  }

  updateOrder(order: Order): Observable<Order> {
    return this.httpService.put<Order>(api.apiUrl + api.type.order + api.method.update + "/" + order.id, order);
  }
}
