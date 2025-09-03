import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { api } from '../../api';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  constructor(private httpService: HttpClient) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }

  createLayout(body: any): Observable<any> {
    return this.httpService.post<any>(
      `${api.apiUrl}${api.admin}${api.type.layout}${api.method.create}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    );
  }
  getLayout(): Observable<any>{
    return this.httpService.get<any>(`${api.apiUrl}${api.type.layout}`);
  }
}
