import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { Category, CategoryFormat } from '../../interfaces/category.interface';
import { ApiResponse, ApiResponse2 } from '../../interface';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  constructor(private httpService: HttpClient) {}
  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }
  getAllCategories(): Observable<ApiResponse<Category[]>> {
    return this.httpService.get<ApiResponse<Category[]>>(
      `${api.apiUrl}${api.type.category}/categories`,
    );
  }
  getCategoriesPaging(
    page: number = 1,
    size: number = 10,
    sortBy: string = '',
    sortDirection: string = 'DESC',
    keyword: string = '',
  ): Observable<ApiResponse<CategoryFormat[]>> {
    const params = {
      page,
      sortBy,
      sortDirection,
      size,
      keyword,
    };
    return this.httpService.get<ApiResponse<CategoryFormat[]>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.categoryPaging}`,
      {
        headers: this.setHeader(),
        params: params,
        withCredentials: true,
      },
    );
  }
  updateCategory(id: string, body: any): Observable<ApiResponse<Category>> {
    return this.httpService.put<ApiResponse<Category>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.update}/${id}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  addCategory(body: any): Observable<ApiResponse<Category>> {
    return this.httpService.post<ApiResponse<Category>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.create}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  deleteCategory(id: string): Observable<ApiResponse<Category>> {
    return this.httpService.delete<ApiResponse<Category>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.delete}/${id}`,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updateManyCategory(
    ids: string[],
    destination: string,
  ): Observable<ApiResponse2<Category[]>> {
    const updateData = {
      ids,
      destination
    }
    return this.httpService.patch<ApiResponse2<Category[]>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.updateDestinationCategories}`,
      updateData,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  deleteManyCategory(ids: string[]): Observable<ApiResponse2<Category[]>> {
    return this.httpService.delete<ApiResponse2<Category[]>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.deleteManyCategories}`,
      {
        body: ids,
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updateIndex(body: any): Observable<ApiResponse<Category[]>>{
    return this.httpService.patch<ApiResponse<Category[]>>(
      `${api.apiUrl}${api.admin}${api.type.category}${api.method.updateIndex}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    );
  }
}
