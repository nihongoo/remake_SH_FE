import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  Order,
  OrderBodyData,
  OrderDetail,
  OrderDetail2,
  OrderDetailBodyData,
  ServiceFee,
  TotalAndDiscount,
} from '../../interfaces/order.interface';
import { Observable } from 'rxjs';
import { api } from '../../api';
import { ApiResponse, ApiResponse2 } from '../../interface';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  constructor(private httpService: HttpClient) { }

  setHeader() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return headers;
  }

  getOderObservable(status: string): Observable<ApiResponse<Order[]>> {
    return this.httpService.get<ApiResponse<Order[]>>(
      `${api.apiUrl} ${api.type.order}${api.method.findByStatus}/${ status }`,
    );
  }
  getOderByIdObservable(id: string): Observable<ApiResponse<Order>> {
    return this.httpService.get<ApiResponse<Order>>(
      `${api.apiUrl}${api.type.order}${api.method.findById}/${id}`,
    );
  }

  createOrder(order: OrderBodyData): Observable<ApiResponse<Order>> {
    return this.httpService.post<ApiResponse<Order>>(
      `${api.apiUrl}${api.type.order}${api.method.create}`,
      order,
    );
  }

  updateOrder(order: Order): Observable<Order> {
    return this.httpService.put<Order>(
      `${api.apiUrl}${api.type.order}${api.method.update}/${order.id}`,
      order,
    );
  }

  updateOrderById(
    id: string,
    orderBody: OrderBodyData,
  ): Observable<ApiResponse<Order[]>> {
    return this.httpService.put<ApiResponse<Order[]>>(
      `${api.apiUrl}${api.type.order}${api.method.update}/${id}`,
      orderBody,
    );
  }

  getOrderDetail(orderId: string): Observable<ApiResponse<OrderDetail2[]>> {
    return this.httpService.get<ApiResponse<OrderDetail2[]>>(
      `${api.apiUrl}${api.type.orderDetail}${api.method.findByOrderId}/${orderId}`,
    );
  }

  getOrderByTableId(tableId: string): Observable<ApiResponse<Order[]>> {
    return this.httpService.get<ApiResponse<Order[]>>(
      `${api.apiUrl}${api.type.order}${api.method.findByTableAndStatus}/${tableId}/UNCHECKED`,
    );
  }

  getOneOrderByTableId(tableId: string): Observable<ApiResponse<Order>> {
    return this.httpService.get<ApiResponse<Order>>(
      `${api.apiUrl}${api.type.order}${api.method.findOneByTableAndStatus}/${tableId}/UNCHECKED`,
    );
  }


  updateOrderDetail(
    orderDetailId: string,
    orderDetailBody: OrderDetail2,
  ): Observable<ApiResponse<OrderDetail2>> {
    return this.httpService.put<ApiResponse<OrderDetail2>>(
      `${api.apiUrl}${api.type.orderDetail}${api.method.update}/${orderDetailId}`,
      orderDetailBody,
    );
  }

  deleteOrderDetail(orderDetailId: string): Observable<ApiResponse<OrderDetail2[]>> {
    return this.httpService.delete<ApiResponse<OrderDetail2[]>>(
      `${api.apiUrl}${api.type.orderDetail}${api.method.delete}/${orderDetailId}`,
    );
  }

  getAllOrderDetailByStatus(): Observable<ApiResponse<OrderDetail2[]>> {
    return this.httpService.get<ApiResponse<OrderDetail2[]>>(
      `${api.apiUrl}${api.type.orderDetail}${api.method.findByStatus}/PROCESSING`,
    );
  }

  createOrderDetail(
    orderDetailList: OrderDetail2[],
  ): Observable<ApiResponse<OrderDetail2[]>> {
    return this.httpService.post<ApiResponse<OrderDetail2[]>>(
      `${api.apiUrl}${api.type.orderDetail}${api.method.create}`,
      orderDetailList,
    );
  }

  getTotalPrice(id: string): Observable<ApiResponse<TotalAndDiscount>> {
    return this.httpService.get<ApiResponse<TotalAndDiscount>>(
      `${api.apiUrl}${api.type.orderDetail}/getTotalPrice/${id}`,
    );
  }

  getOrderPaging(
    page: number = 1,
    sortBy: string = '',
    sortDirection: string = '',
    size: number = 10,
    status: string = '',
    table_id: string = '',
    payment_method: string = '',
    firstTime: string = '',
    secondTime: string = '',
    search: string = ''
  ): Observable<ApiResponse<Order[]>> {

    const params = {
      page,
      sortBy,
      sortDirection,
      size,
      status,
      table_id,
      payment_method,
      firstTime,
      secondTime,
      search
    }

    return this.httpService.get<ApiResponse<Order[]>>(
      `${api.apiUrl}${api.admin}${api.type.order}${api.method.ordersPaging}`,
      {
        headers: this.setHeader(),
        params: params
      }
    )
  }
  deleteOrder(id: string): Observable<ApiResponse<Order[]>> {
    return this.httpService.delete<ApiResponse<Order[]>>(
      `${api.apiUrl}${api.type.order}${api.method.delete}/${id}`,
      {
        headers: this.setHeader(),
        withCredentials: true
      }
    )
  }
  countCartItem():Number {
    const orderDetailString: string = localStorage.getItem('orderDetail') || '[]';
    const listOrderDetail: [] = JSON.parse(orderDetailString);
    return listOrderDetail.length;
  }
  deleteManyOrders(ids: string[] = []): Observable<ApiResponse2<Order[]>> {
    return this.httpService.delete<ApiResponse2<Order[]>>(`${api.admin}${api.type.order}${api.method.deleteOrders}`,
      {
        body: ids,
        headers: this.setHeader(),
        withCredentials: true
      }
    )
  }

  getQrCodeBank(): Observable<any> {
    return this.httpService.get(`${api.apiUrl}/qrcode/qrcodes`);
  }

  upLoadQrCodeImage(formData: FormData): Observable<any>{
    
    return this.httpService.post<any>(`${api.apiUrl}${api.admin}/qrcode/upload`, formData, {
      headers: this.setHeader(),
      withCredentials: true,
    })
  }
  updateOrderAdmin(id:string,body:Order):Observable<ApiResponse<Order>> {
    return this.httpService.patch<ApiResponse<Order>>(
      `${api.apiUrl}${api.admin}${api.type.order}${api.method.update}/${id}`,
      body,
      {
        headers: this.setHeader(),
        withCredentials: true,
      }
    )
  }

  updateServiceFee(id:string,body: ServiceFee): Observable<ApiResponse<ServiceFee>> {
    return this.httpService.patch<ApiResponse<ServiceFee>>(`${api.apiUrl}${api.admin}${api.type.serviceFee}${api.method.update}/${id}`, body, {
      headers: this.setHeader(),
      withCredentials: true
    });
  }

  deleteServiceFee(id: string): Observable<ApiResponse<void>>{
    return this.httpService.delete<ApiResponse<void>>(`${api.apiUrl}${api.admin}${api.type.serviceFee}${api.method.delete}/${id}`, {
      headers: this.setHeader(),
      withCredentials: true
    });
  }
}
