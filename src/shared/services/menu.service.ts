import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Item, CategoryTable, MenuData } from '../interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private httpService: HttpClient) { }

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

  getItemsObservable(): Observable<Item[]>{
    const res = this.httpService.get<Item[]>(this.apiUrl);
    return res;
  }

}
