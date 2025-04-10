import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Table } from '../../interfaces/table.interface';

@Injectable({
  providedIn: 'root'
})
export class TableService {

  constructor(private httpService: HttpClient) { }
  private apiUrl = 'http://localhost:8080/api/table/tables';
  


  getTableObservable(): Observable<Table[]>{
    const res = this.httpService.get<Table[]>(this.apiUrl);
    return res;
  }
}
