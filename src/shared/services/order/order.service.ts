import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Order, ListOrderResponse, OrderResponse } from '../../interfaces/order.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private httpClient: HttpClient) { }
  apiUrl = 'http://localhost:8080/api/order'
  getOderObservable(): Observable<ListOrderResponse>{
    const res = this.httpClient.get<ListOrderResponse>(`${this.apiUrl}/findbystatus/uncheck`);
    return res;
  }
  getOderByIdObservable(id: string): Observable<OrderResponse> {
    const res = this.httpClient.get<OrderResponse>(`${this.apiUrl}/findbyid/${id}`);
    return res;
  }
}
