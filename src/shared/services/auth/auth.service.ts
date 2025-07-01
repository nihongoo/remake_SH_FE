import { Injectable } from '@angular/core';
import { UserService } from '../user/user.service';
import { jwtDecode } from "jwt-decode";
import { UserJwtPayload } from '../../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  getToken():string|null{
    const token = localStorage.getItem('token');
    return token;
  }
  isAuthenticated() {
    const token = this.getToken();
    if (token===null) {
      return false;
    }
    if (!this.isNotExprired(token)) {
      return false;
    }
    return true;
  }

  getRole() {
    const token = this.getToken();
    if (!token) {
      return "";
    }
    const decoded: UserJwtPayload = jwtDecode(token);
    
    return decoded.authority;
  }
  isNotExprired(token: string): boolean {
    const now = Math.floor(Date.now()/1000);
    const decoded: UserJwtPayload = jwtDecode(token);
    
    if (decoded.exp! < now) {
      return false;
    }
    return true;
  }
}
