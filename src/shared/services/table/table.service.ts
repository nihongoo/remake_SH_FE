import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Table } from '../../interfaces/table.interface';
import {api} from "../../api";

@Injectable({
  providedIn: 'root'
})
export class TableService {

  constructor(private httpService: HttpClient) { }
  private apiUrl = api.apiUrl + api.type.table + '/tables';

  getTableObservable(): Observable<Table[]>{
    const res = this.httpService.get<Table[]>(this.apiUrl);
    return res;
  }
}
