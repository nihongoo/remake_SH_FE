import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { ApiResponse } from '../../interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(
    private httpClient: HttpClient
  ) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }

  getStatiticsProduct(
    firstTime: string = '',
    secondTime: string = '',
    sortDirection: string = 'DESC'
  ): Observable<ApiResponse<{
    product_name_en: string,
    product_name_vn: string,
    quantity: number
  }[]>> {
    const params = {
      firstTime,
      secondTime,
      sortDirection
    }
    return this.httpClient.get<ApiResponse<{
      product_name_en: string,
      product_name_vn: string,
      quantity: number
    }[]>>(
      `${api.apiUrl}${api.admin}${api.type.product}/productInDetailCount`,
      {
        headers: this.setHeader(),
        params: params,
        withCredentials: true
      });
  }
}
