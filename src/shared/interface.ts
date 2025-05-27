export interface MenuData {
  background: Background[];
}

export interface Background {
  name: string;
}

export interface CategoryTableResponse extends ApiResponse {
  data: CategoryTable[];
}

export interface CategoryTable {
  id: string;
  name: string;
  level: number;
  table: Tables[];
}
export interface Tables {
  id: string;
  name: string;
  status: string;
  categoryId: string;
}
export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: string;
}

export interface ResponseLogin extends ApiResponse {
  data: {
    user: {
      type: string;
      id: string;
      name: '';
      role: '';
    };
    access_token: string;
  };
}

export interface ResponseRegister extends ApiResponse {
  data: RegisterForm[];
}

export interface ApiResponse {
  statuscode: number;
  message: string;
  meta: any;
}

export interface Report {
  en: string;
  vn: string;
}
