import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginForm, ResponseLogin } from '../../interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private httpService: HttpClient) { }

  login(loginForm: LoginForm): Observable<ResponseLogin> {
    const res = this.httpService.post<ResponseLogin>("http://localhost:8080/api/auth/login", loginForm)
    return res;
  }

}
