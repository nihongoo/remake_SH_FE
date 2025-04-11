import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { RegisterForm, ResponseLogin, ResponseRegister } from '../../interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpService: HttpClient) { }

  login(loginForm: any): Observable<ResponseLogin> {
    const res = this.httpService.post<ResponseLogin>("http://localhost:8080/api/auth/login", loginForm, {
      withCredentials: true
    })
    return res;
  }
  register(registerForm: RegisterForm): Observable<ResponseRegister> {
    const res = this.httpService.post<ResponseRegister>("http://localhost:8080/api/auth/register", registerForm)
    return res;

  }
}
