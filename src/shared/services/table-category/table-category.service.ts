import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TableCategory } from '../../interfaces/table-category.interface';
import { api } from '../../api';
import { ApiResponse, ApiResponse2 } from '../../interface';

@Injectable({
  providedIn: 'root',
})
export class TableCategoryService {


  constructor(private httpService: HttpClient) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }

  getTableCategoriesPaging(
    page: number = 1,
    size: number = 10,
    sortBy: string = '',
    sortDirection: string = 'DESC',
    keyword: string = ''
  ): Observable<ApiResponse<TableCategory[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sortBy', sortBy)
      .set('sortDirection', sortDirection)
      .set('keyword', keyword);

    return this.httpService.get<ApiResponse<TableCategory[]>>(
      `${api.apiUrl}${api.admin}${api.type.tableCategory}${api.method.tableCategoriesPaging}`,
      {
        params,
        headers: this.setHeader(),
        withCredentials: true,
      }
    );
  }

  getTableCategories(): Observable<ApiResponse<TableCategory[]>>{
    return this.httpService.get<ApiResponse<TableCategory[]>>(`${api.apiUrl}${api.type.tableCategory}${api.method.tableCategories}`);
  }

  createTableCategory(body: any): Observable<ApiResponse<TableCategory>> {
    return this.httpService.post<ApiResponse<TableCategory>>(
      `${api.apiUrl}${api.admin}${api.type.tableCategory}${api.method.create}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      }
    )
  }
  deleteTableCategory(id: string): Observable<ApiResponse<TableCategory>> {
    return this.httpService.delete<ApiResponse<TableCategory>>(
      `${api.apiUrl}${api.admin}${api.type.tableCategory}${api.method.delete}/${ id }`,
      {
        headers: this.setHeader(),
        withCredentials: true,
      }
    )
  }
  updateTableCategory(id: string, body: any): Observable<ApiResponse<TableCategory>> {
    return this.httpService.put<ApiResponse<TableCategory>>(
      `${api.apiUrl}${api.admin}${api.type.tableCategory}${api.method.update}/${ id }`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      }
    )
  }

  
    updateLevelTableCategories(ids: string[], level: number): Observable<ApiResponse2<TableCategory[]>> {
      const data = {
        ids: ids,
        level: level
      }
      return this.httpService.patch<ApiResponse2<TableCategory[]>>(
        `${api.apiUrl}${api.admin}${api.type.tableCategory}${api.method.updateLevelTableCategories}`,
        data,
        {
          headers: this.setHeader(),
          withCredentials: true
        }
      )
    }
  
  deleteManyTableCategories(ids: string[] = []): Observable<ApiResponse2<TableCategory[]>> {
    return this.httpService.delete<ApiResponse2<TableCategory[]>>(
      `${api.apiUrl}${api.admin}${api.type.tableCategory}${api.method.deleteTableCategories}`,
        {
          body: ids,
          headers: this.setHeader(),
          withCredentials: true
        }
      )
    }
  
}
