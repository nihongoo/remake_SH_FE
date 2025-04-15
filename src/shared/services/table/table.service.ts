import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {api} from "../../api";
import {CategoryTableResponse } from '../../interface';

@Injectable({
  providedIn: 'root'
})
export class TableService {

  constructor(private httpService: HttpClient) { }
  private apiUrl = api.apiUrl + api.type.table + '/tables';

  getTableObservable(): Observable<CategoryTableResponse>{
    const res = this.httpService.get<CategoryTableResponse>(this.apiUrl);
    return res;
  }
}
