import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  ApiResponse,
  ApiResponse2,
  RegisterForm,
  ResponseLogin,
} from '../../interface';
import { map, Observable } from 'rxjs';
import { api } from '../../api';
import { CurrentUser, User, UserManage } from '../../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private httpService: HttpClient) {}

  login(loginForm: any): Observable<ApiResponse<ResponseLogin>> {
    return this.httpService.post<ApiResponse<ResponseLogin>>(
      api.apiUrl + api.type.auth + api.method.login,
      loginForm,
      { withCredentials: true },
    );
  }
  // register(registerForm: RegisterForm): Observable<ResponseRegister> {
  //   return this.httpService.post<ResponseRegister>(
  //     api.apiUrl + api.type.auth + api.method.register,
  //     registerForm,
  //   );
  // }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }
  logout() {
    this.setHeader();
    return this.httpService.post(
      api.apiUrl + api.type.auth + api.method.logout,
      null,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  getCurrentUser(): Observable<ApiResponse<CurrentUser>> {
    return this.httpService.get<ApiResponse<CurrentUser>>(
      api.apiUrl + api.type.auth + api.method.account,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  getUsersPaging(
    page: number = 1,
    pageSize: number = 10,
    sortBy: string = '',
    sortDirection: string = 'DESC',
    keyword: string = '',
    role: string = '',
  ): Observable<ApiResponse<UserManage[]>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', pageSize.toString())
      .set('sortBy', sortBy)
      .set('sortDirection', sortDirection)
      .set('keyword', keyword)
      .set('role', role);

    return this.httpService.get<ApiResponse<UserManage[]>>(
      api.apiUrl + api.admin + api.type.user + api.method.usersPaging,
      {
        params,
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  createUser(body: any): Observable<ApiResponse<UserManage>> {
    return this.httpService.post<ApiResponse<UserManage>>(
      api.apiUrl + api.admin + api.type.user + api.method.create,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updateUser(id: string, body: any): Observable<ApiResponse<UserManage>> {
    return this.httpService.put<ApiResponse<UserManage>>(
      api.apiUrl + api.admin + api.type.user + api.method.update + `/${id}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updatePartial(id: string, body: any): Observable<ApiResponse<UserManage>> {
    return this.httpService.patch<ApiResponse<UserManage>>(
      api.apiUrl +
        api.admin +
        api.type.user +
        api.method.update_partial +
        `/${id}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  updatePassword(id: string, password: string): Observable<ApiResponse<UserManage>> {
    return this.httpService.patch<ApiResponse<UserManage>>(
      api.apiUrl +
        api.admin +
        api.type.user +
        api.method.update_password +
        `/${id}`,
      password,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  updateRole(id: string, role: string): Observable<ApiResponse<UserManage>> {
    return this.httpService.patch<ApiResponse<UserManage>>(
      api.apiUrl +
        api.admin +
        api.type.user +
        api.method.update_role +
        `/${id}`,
      role,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  deleteUser(id: string): Observable<ApiResponse<UserManage>> {
    return this.httpService.delete<ApiResponse<UserManage>>(
      api.apiUrl + api.admin + api.type.user + api.method.delete + `/${id}`,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }

  updateRoleManyUsers(
    ids: string[],
    role: string,
  ): Observable<ApiResponse2<UserManage[]>> {
    const data = {
      ids: ids,
      role: role,
    };
    return this.httpService.patch<ApiResponse2<UserManage[]>>(
      api.apiUrl + api.admin + api.type.user + api.method.updateRoleUsers,
      data,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  deleteManyUsers(ids: string[] = []): Observable<ApiResponse2<UserManage[]>> {
    return this.httpService.delete<ApiResponse2<UserManage[]>>(
      api.apiUrl + api.admin + api.type.user + api.method.deleteUsers,
      {
        body: ids,
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
  getRole(): string {
    return localStorage.getItem('role') || '';
  }

  getAllUser() :Observable<ApiResponse<User[]>> {
    return this.httpService.get<ApiResponse<User[]>>(api.apiUrl + api.admin + api.type.user + '/users', {
      headers: this.setHeader(),
      withCredentials: true
    });
  }
}
