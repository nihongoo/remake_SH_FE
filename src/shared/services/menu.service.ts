import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {Product, ProductList} from "../interfaces/product.interface";
import {Category, CategoryList} from "../interfaces/category.interface";
import { Item, CategoryTable, MenuData } from '../interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private httpService: HttpClient) { }

  private apiUrl = '/MockDataJson/data.json';
  private url = '/MockDataJson/';
  private apiUrl = '/data.json';
  private apiTableUrl = '/SafeHouse.TableCategory.json'


  getDataObservable(): Observable<MenuData> {
    const res = this.httpService.get<MenuData>(this.apiUrl);
    return res;
  }

  getDataTableCateObservable(): Observable<CategoryTable[]> {
    const res = this.httpService.get<CategoryTable[]>(this.apiTableUrl);
    return res;
  }

  getProductObservable(): Observable<ProductList> {
    const res: Observable<ProductList> = this.httpService.get<ProductList>(this.url + "productData.json");

    return res;
  }

  getCategoryObservable(): Observable<CategoryList> {
    const res: Observable<CategoryList> = this.httpService.get<CategoryList>(this.url + "categoryData.json");

    return res;
  }

}
