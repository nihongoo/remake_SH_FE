import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MenuData } from '../interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private httpService: HttpClient) { }

  private apiUrl = '/MockDataJson/data.json';
  private urlMock = '/MockDataJson/';
  private urlProduct = 'http://localhost:8080/api/product/';
  private urlCategories = 'http://localhost:8080/api/category/';

  getDataObservable(): Observable<MenuData> {
    const res: Observable<MenuData>  = this.httpService.get<MenuData>(this.apiUrl);
    return res;
  }

  getAllProducts(): Observable<any> {
    return this.httpService.get<any>(this.urlProduct + "products");
  }

  getAllCategories(): Observable<any> {
    return this.httpService.get<any>(this.urlCategories + "categories");
  }

}
