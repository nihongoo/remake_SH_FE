import {UserRoleType} from "../types/user.type";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRoleType;
}

