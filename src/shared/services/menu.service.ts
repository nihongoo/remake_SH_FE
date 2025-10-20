import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ApiResponse,
  ApiResponse2,
  CategoryTable,
  MenuData,
} from '../interface';
import { api } from '../api';
import { Product } from '../interfaces/product.interface';
import { Category } from '../interfaces/category.interface';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  constructor(private httpService: HttpClient) {}

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }
  private apiTable = '/SafeHouse.TableCategory.json';

  getDataObservable(): Observable<MenuData> {
    return this.httpService.get<MenuData>(api.backgroundApiUrl);
  }

  getDataTableCateObservable(): Observable<CategoryTable[]> {
    return this.httpService.get<CategoryTable[]>(this.apiTable);
  }

  getAllProducts(): Observable<ApiResponse<Product[]>> {
    return this.httpService.get<ApiResponse<Product[]>>(
      api.apiUrl + api.type.product + '/products',
    );
  }

  getAllCategories(): Observable<ApiResponse<Category[]>> {
    return this.httpService.get<ApiResponse<Category[]>>(
      api.apiUrl + api.type.category + '/categories',
    );
  }

  getProductsPaging(
    page: number = 1,
    size: number = 10,
    sortBy: string = '',
    sortDirection: string = 'DESC',
    keyword: string = '',
    status: string = '',
    destination: string = '',
  ): Observable<ApiResponse<Product[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('sortDirection', sortDirection)
      .set('keyword', keyword)
      .set('status', status)
      .set('destination', destination);

    return this.httpService.get<ApiResponse<Product[]>>(
      api.apiUrl + api.admin + api.type.product + api.method.productsPaging,
      {
        params,
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  createProduct(body: any): Observable<ApiResponse<Product>> {
    return this.httpService.post<ApiResponse<Product>>(
      api.apiUrl + api.admin + api.type.product + api.method.create,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updateProduct(id: string, body: any): Observable<ApiResponse<Product>> {
    return this.httpService.put<ApiResponse<Product>>(
      api.apiUrl + api.admin + api.type.product + api.method.update + `/${id}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  deleteProduct(id: string): Observable<ApiResponse<Product>> {
    return this.httpService.delete<ApiResponse<Product>>(
      api.apiUrl + api.admin + api.type.product + api.method.delete + `/${id}`,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updateStatusManyProduct(
    ids: string[],
    status: boolean = true,
  ): Observable<ApiResponse2<Product>> {
    const data = {
      ids: ids,
      status: status,
    };
    return this.httpService.patch<ApiResponse2<Product>>(
      api.apiUrl +
        api.admin +
        api.type.product +
        api.method.updateStatusProducts,
      data,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  deleteManyProduct(ids: string[] = []): Observable<ApiResponse2<Product>> {
    return this.httpService.delete<ApiResponse2<Product>>(
      api.apiUrl + api.admin + api.type.product + api.method.deleteProducts,
      {
        body: ids,
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
}
