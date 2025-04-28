import { find } from "rxjs";

export const api = {
  backgroundApiUrl: "/MockDataJson/data.json",
  apiUrl: "http://localhost:8080/api",
  type: {
    category: "/category",
    discount: "/discount",
    order: "/order",
    orderDetail: "/orderDetail",
    product: "/product",
    table: "/table",
    user: "/user",
    auth: "/auth"
  },
  method: {
    create: "/create",
    update: "/update",
    delete: "/delete",
    findByStatus: "/findByStatus",
    findById: "/findById",
    login: "/login",
    register: "/register",
    logout: "/logout",
    findByOrderId: "/findByOrderId",
    findByTableAndStatus: "/findByTableAndStatus",
    account: "/account"
    
  }
}
