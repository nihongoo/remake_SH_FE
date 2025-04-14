export interface MenuData {
  background: Background[]
}

export interface Background {
  name: string
}

export interface ListCategoryTables {
  data: CategoryTable[]
}
export interface CategoryTable{
  _id: string;
  name: string;
  level: number;
  tables: Tables[];
}
export interface Tables{
  _id: string;
  name: string;
  status: string;
  categoryId: string;
}
export interface RegisterForm {
  name: string,
  email: string,
  password: string,
  phoneNumber: string,
  role: string
}

export interface ResponseLogin{
  token: string;
  type: string;
  id: string;
  name: string;
  role: string;
}

export interface ResponseRegister {
  statusCode: number;
  message: string;
  meta: any;
  data: RegisterForm[];
}

