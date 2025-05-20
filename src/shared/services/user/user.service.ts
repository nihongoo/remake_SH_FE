import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RegisterForm, ResponseLogin, ResponseRegister } from '../../interface';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { CurrentUserResponse } from '../../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private httpService: HttpClient) {}

  login(loginForm: any): Observable<ResponseLogin> {
    return this.httpService.post<ResponseLogin>(
      api.apiUrl + api.type.auth + api.method.login,
      loginForm,
      { withCredentials: true },
    );
  }
  register(registerForm: RegisterForm): Observable<ResponseRegister> {
    return this.httpService.post<ResponseRegister>(
      api.apiUrl + api.type.auth + api.method.register,
      registerForm,
    );
  }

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
  getCurrentUser(): Observable<CurrentUserResponse> {
    return this.httpService.get<CurrentUserResponse>(
      api.apiUrl + api.type.auth + api.method.account,
      {
        headers: this.setHeader(),
        withCredentials: true,
      },
    );
  }
}
