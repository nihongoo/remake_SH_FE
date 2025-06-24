import { JwtPayload } from 'jwt-decode';
import { ApiResponse } from '../interface';
import { UserRoleType } from '../types/user.type';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRoleType;
}
export interface UserManage {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  role: string;
}

export interface CurrentUser {

  type: string;
  id: string;
  name: string;
  role: string;

}

export interface UserJwtPayload extends JwtPayload{
  authority: string;
  user: {
    id: string;
    name: string;
    role: string;
    type: string;
  }
}
