import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Order, OrderResponse } from '../../interfaces/order.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private httpClient: HttpClient) { }
  apiUrl = 'http://localhost:8080/api/order/uncheck'
  getOderObservable(): Observable<OrderResponse>{
    const res = this.httpClient.get<OrderResponse>(this.apiUrl);
    return res;
  }
}
