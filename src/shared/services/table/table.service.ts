import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { ApiResponse, ApiResponse2, CategoryTable } from '../../interface';
import { Table, TableBodyData, TableWithTableCategory} from '../../interfaces/table.interface';

@Injectable({
  providedIn: 'root',
})
export class TableService {

  constructor(private httpService: HttpClient) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }
  getTableObservable(): Observable<ApiResponse<CategoryTable[]>> {
    const res = this.httpService.get<ApiResponse<CategoryTable[]>>(`${api.apiUrl}${api.type.table}/tables`);
    return res;
  }
  getTableById(id: string): Observable<ApiResponse<Table>> {
    const res = this.httpService.get<ApiResponse<Table>>(
      `${api.apiUrl}${api.type.table}${api.method.findById}/${id}`,
    );
    return res;
  }
  updateTable(id: string, body: TableBodyData): Observable<ApiResponse<Table>> {
    const res = this.httpService.put<ApiResponse<Table>>(
      `${api.apiUrl}${api.type.table}${api.method.update}/${id}`,
      body
    );
    return res;
  }

  getTablesPaging(
    page: number = 1,
    pageSize: number = 10,
    sortBy: string = '',
    sortDirection: string = 'DESC',
    keyword: string = '',
    category: string = ''
  ): Observable<ApiResponse<TableWithTableCategory[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString())
      .set('sortBy', sortBy)
      .set('sortDirection', sortDirection)
      .set('keyword', keyword)
      .set('category', category);

    return this.httpService.get<ApiResponse<TableWithTableCategory[]>>(
      `${api.apiUrl}${api.admin}${api.type.table}${api.method.tablesPaging}`,
      {
        params,
        headers: this.setHeader(),
        withCredentials: true,
      }
    )
  }
  deleteTable(id: string): Observable<ApiResponse<Table>> {
    return this.httpService.delete<ApiResponse<Table>>(
      `${api.apiUrl}${api.admin}${api.type.table}${api.method.delete}/${ id }`,
      {
        headers: this.setHeader(),
        withCredentials: true,
      }
    );
  }
  createTable(body: any): Observable<ApiResponse<TableWithTableCategory>> {
    return this.httpService.post<ApiResponse<TableWithTableCategory>>(
      `${api.apiUrl}${api.admin}${api.type.table}${api.method.create}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      }
    )
  }

  updateCategoryManyTables(ids: string[], categoryId: string): Observable<ApiResponse2<TableWithTableCategory[]>> {
      const data = {
        ids: ids,
        categoryId: categoryId
      }
    return this.httpService.patch<ApiResponse2<TableWithTableCategory[]>>(
      `${api.apiUrl}${api.admin}${api.type.table}${api.method.updateCategoryTables}`,
      data,
        {
          headers: this.setHeader(),
          withCredentials: true
        }
      )
    }
  
  deleteManyTables(ids: string[] = []): Observable<ApiResponse2<TableWithTableCategory[]>> {
    return this.httpService.delete<ApiResponse2<TableWithTableCategory[]>>(
      `${api.apiUrl}${api.admin}${api.type.table}${api.method.deleteTables}`,
        {
          body: ids,
          headers: this.setHeader(),
          withCredentials: true
        }
      )
    }
}
