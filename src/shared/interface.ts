export interface MenuData {
  background: Background[];
}

export interface Background {
  name: string;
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

export interface ResponseLogin {
  user: {
    type: string;
    id: string;
    name: '';
    role: '';
  };
  access_token: string;

}


export interface ApiResponse<T> {
  errors?: string[];
  message: string;
  meta: any;
  statusCode: string;
  data: T
}

export interface Report {
  en: string;
  vn: string;
}

export interface ISelect {
  value: string;
  name: string;
  col?: string;
}

export interface ApiResponse2<T> {
  errors?: string[];
  message: string;
  meta: any;
  statusCode: string;
  data: {
    success: number;
    failed: number;
    data: T;
  }
}
