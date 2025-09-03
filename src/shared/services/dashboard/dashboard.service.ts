import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Dashboard } from '../../interfaces/dashboard.interface';
import { api } from '../../api';
import { ApiResponse } from '../../interface';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(private httpService: HttpClient) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }
  totalCount(): Observable<ApiResponse<Dashboard>> {
    return this.httpService.get<ApiResponse<Dashboard>>(
      `${api.apiUrl}${api.admin}${api.type.dashboard}${api.method.totalCount}`,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    )
  }
}
