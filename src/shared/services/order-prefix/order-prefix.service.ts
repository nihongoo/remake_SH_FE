import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ApiResponse,
} from '../../interface';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { OrderPrefixResponse } from '../../interfaces/order-prefix.interface';

@Injectable({
  providedIn: 'root',
})
export class OrderPrefixService {
  constructor(private httpService: HttpClient) {}

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }
  getOrderPrefix(): Observable<ApiResponse<OrderPrefixResponse>> {
    this.setHeader();
    return this.httpService.get<ApiResponse<OrderPrefixResponse>>(
      `${api.apiUrl}${api.admin}${api.type.order_prefix}`,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  createOrderPrefix(body: any): Observable<ApiResponse<OrderPrefixResponse>> {
    return this.httpService.post<ApiResponse<OrderPrefixResponse>>(
      `${api.apiUrl}${api.admin}${api.type.order_prefix}${api.method.create}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    )
  }
}
