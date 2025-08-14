import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { api } from '../../api';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../interface';
import { Role, RoleBody } from '../../interfaces/role.interface';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  constructor(
    private httpClient: HttpClient
  ) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    })
    return headers;
  }
  getRolePaging(
    page: number = 1,
    size: number = 25,
    sortBy: string = '',
    sortDirection: string = '',
    name: string = ''
  ): Observable<ApiResponse<Role[]>> {
    return this.httpClient.get<ApiResponse<Role[]>>(
      `${api.apiUrl}${api.type.role}${api.method.rolePaging}`,
      {
      headers: this.setHeader(),
      params: {
        page,
        size,
        sortBy,
        sortDirection,
        name
      }
    })
  }
  create(
    body: Role
  ): Observable<ApiResponse<Role>> {
    return this.httpClient.post<ApiResponse<Role>>(
      `${api.apiUrl}${api.type.role}${api.method.create}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    );
  }
  update(
    body: Role
  ): Observable<ApiResponse<Role>> {
    return this.httpClient.put<ApiResponse<Role>>(
      `${api.apiUrl}${api.type.role}${api.method.update}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    );
  }
  delete(id: string): Observable<ApiResponse<Role>> {
    return this.httpClient.delete<ApiResponse<Role>>(
      `${api.apiUrl}${api.type.role}${api.method.delete}/${id}`,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    );
  }

  getAll(): Observable<ApiResponse<Role[]>>{
    return this.httpClient.get<ApiResponse<Role[]>>(
      `${api.apiUrl}${api.type.role}${api.method.getAll}`,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    )
  }
}
