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

export interface CurrentUserResponse extends ApiResponse {
  data: {
    type: string;
    id: string;
    name: string;
    role: string;
  };
}
