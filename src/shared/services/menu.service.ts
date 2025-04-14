import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CategoryTable, MenuData } from '../interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private httpService: HttpClient) { }

  private apiUrl = '/MockDataJson/data.json';
  private apiProduct = 'http://localhost:8080/api/product/';
  private apiCategories = 'http://localhost:8080/api/category/';
  private apiTable = '/SafeHouse.TableCategory.json'

  getDataObservable(): Observable<MenuData> {
    const res: Observable<MenuData>  = this.httpService.get<MenuData>(this.apiUrl);
    return res;
  }

  getDataTableCateObservable(): Observable<CategoryTable[]> {
    const res = this.httpService.get<CategoryTable[]>(this.apiTable);
    return res;
  }

  getAllProducts(): Observable<any> {
    return this.httpService.get<any>(this.apiProduct + "products");
  }

  getAllCategories(): Observable<any> {
    return this.httpService.get<any>(this.apiCategories + "categories");
  }

}
