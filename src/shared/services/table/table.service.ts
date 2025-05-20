import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { CategoryTableResponse } from '../../interface';
import { TableBodyData, TableResponse } from '../../interfaces/table.interface';

@Injectable({
  providedIn: 'root',
})
export class TableService {
  constructor(private httpService: HttpClient) {}
  private apiUrl = api.apiUrl + api.type.table + '/tables';

  getTableObservable(): Observable<CategoryTableResponse> {
    const res = this.httpService.get<CategoryTableResponse>(this.apiUrl);
    return res;
  }
  getTableById(id: string): Observable<TableResponse> {
    const res = this.httpService.get<TableResponse>(
      api.apiUrl + api.type.table + api.method.findById + '/' + id,
    );
    return res;
  }
  updateTable(id: string, body: TableBodyData): Observable<TableResponse> {
    const res = this.httpService.put<TableResponse>(
      api.apiUrl + api.type.table + api.method.update + '/' + id,
      body,
    );
    return res;
  }
}
