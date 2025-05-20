import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryTable, MenuData } from '../interface';
import { api } from '../api';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  constructor(private httpService: HttpClient) {}

  private apiTable = '/SafeHouse.TableCategory.json';

  getDataObservable(): Observable<MenuData> {
    return this.httpService.get<MenuData>(api.backgroundApiUrl);
  }

  getDataTableCateObservable(): Observable<CategoryTable[]> {
    return this.httpService.get<CategoryTable[]>(this.apiTable);
  }

  getAllProducts(): Observable<any> {
    return this.httpService.get<any>(
      api.apiUrl + api.type.product + '/products',
    );
  }

  getAllCategories(): Observable<any> {
    return this.httpService.get<any>(
      api.apiUrl + api.type.category + '/categories',
    );
  }
}
