import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RegisterForm, ResponseLogin, ResponseRegister } from '../../interface';
import { Observable } from 'rxjs';
import {api} from "../../api";

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpService: HttpClient) { }

  login(loginForm: any): Observable<ResponseLogin> {
    return this.httpService.post<ResponseLogin>(
      api.apiUrl + api.type.auth + api.method.login,
      loginForm,
      {withCredentials: true}
    )
  }
  register(registerForm: RegisterForm): Observable<ResponseRegister> {
    return this.httpService.post<ResponseRegister>(
      api.apiUrl + api.type.auth + api.method.register,
      registerForm
    )
  }
}
