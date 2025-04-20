import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Order, OrderBodyData, OrderDetail, OrderDetailBodyData } from '../../../shared/interfaces/order.interface';
import { OrderService } from '../../../shared/services/order/order.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() filterType = "";
  @Output() refresh = new EventEmitter<string>();
  @Input() processing = "";
  @Input() order: Order = {
    id: "",
    completedAt: new Date(),
    createdAt: new Date(),
    finalPrice: 0,
    orderDetails: [],
    paymentedAt: new Date(),
    paymentMethod: "TRANSFER",
    discountPrice: 0,
    status: "UNCHECKED",
    table: {
      id: '',
      name: '',
      category: 'VIP',
      status: 'UNSET'
    },
    totalPrice: 0,
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF'
    }
  }
  @Input() orderDetailList: OrderDetail[] = [];
  @Input() orderDetail: OrderDetail = {
    id: "",
    orderId: "",
    product: {
      id: "",
      category: {
        id: "",
        name_en: "",
        name_vn: "",
        category: undefined
      },
      name_en: "",
      name_vn: "",
      price: 0,
      description_en: "",
      description_vn: "",
      image: undefined,
      unit: undefined,
      weight: undefined,
      status: true
    },
    quantity: 0,
    totalPrice: 0,
    discount: undefined,
    note: undefined,
    status: 'PENDING'
  }

  constructor(private orderService: OrderService) { }

  handleDeleteTerm() {
    console.log(1);

    const newOrderDetailList = this.orderDetailList.filter(f =>
      f.id !== this.orderDetail.id
    )
    localStorage.setItem("orderDetail", JSON.stringify(newOrderDetailList))
  }

  handleDelete() {
    this.orderService.deleteOrderDetail(this.orderDetail.id).subscribe(
      (res) => {
        this.updateOrder(this.order)
      }, (err) => {
        console.log(err);
      }
    )
  }

  updateOrder(order: Order) {
    let total = 0;
    let discount = 0;
    this.orderDetailList.map(orderDetail => {
      if (orderDetail.discount) {
        discount += orderDetail.discount
      }
      total += orderDetail.totalPrice
    })
    const orderBodyData: OrderBodyData = {
      id: order.id,
      tableId: order.table.id,
      userId: order.user.id,
      totalPrice: total,
      discountPrice: discount,
      finalPrice: total - discount,
      paymentMethod: order.paymentMethod,
      createdAt: order.createdAt,
      paymentedAt: order.paymentedAt,
      completedAt: order.completedAt,
      status: order.status
    }
    this.orderService.updateOrderById(orderBodyData.id, orderBodyData).subscribe(
      (res) => {
        console.log(res);

      }, (err) => {
        console.log(err);

      }
    )

  }
  decrease(orderDetailId: string) {
    let orderDetailnew: OrderDetail = {
      id: "",
      orderId: "",
      product: {
        id: "",
        category: {
          id: "",
          name_en: "",
          name_vn: "",
          category: undefined
        },
        name_en: "",
        name_vn: "",
        price: 0,
        status: true,
        description_en: "",
        description_vn: "",
        image: "",
        unit: undefined,
        weight: undefined
      },
      quantity: 0,
      status: "PENDING",
      totalPrice: 0,
      discount: undefined,
      note: undefined
    }
    this.orderDetailList.map(orderDetail => {
      if (orderDetail.id === orderDetailId) {
        orderDetail.quantity -= 1;
        orderDetail.totalPrice = orderDetail.quantity * orderDetail.product.price
        orderDetailnew = orderDetail;
      }
    })
    if (orderDetailnew.quantity < 1) {
      const newOrderDetailList = this.orderDetailList.filter(f => f.id != orderDetailnew.id)
      console.log(newOrderDetailList);

      localStorage.setItem("orderDetail", JSON.stringify(newOrderDetailList))
    } else {
      localStorage.setItem("orderDetail", JSON.stringify(this.orderDetailList))
    }

  }
  increase(orderDetailId: string) {
    this.orderDetailList.map(orderDetail => {
      if (orderDetail.id === orderDetailId) {
        orderDetail.quantity += 1;
        orderDetail.totalPrice = orderDetail.quantity * orderDetail.product.price
      }
    })
    localStorage.setItem("orderDetail", JSON.stringify(this.orderDetailList))
  }
  decreaseDb(orderDetailId: string) {
    const quantityNew = this.orderDetail.quantity - 1;
    if (quantityNew < 1) {
      this.handleDelete()
    } else {

      const orderDetail: OrderDetailBodyData = {
        ...this.orderDetail,
        productId: this.orderDetail.product.id,
        quantity: quantityNew,
        totalPrice: this.orderDetail.product.price * quantityNew
      }
      console.log("new order Detail after decrease:", orderDetail);
      this.orderService.updateOrderDetail(orderDetailId, orderDetail).subscribe(
        (res) => {
          console.log(res);
          this.refresh.emit(orderDetailId);
          this.updateOrder(this.order);
          this.refresh.emit(orderDetailId);
        }, (err) => {
          console.log(err);
        }
      )
    }


  }
  increaseDb(OrderDetailId: string) {
    const quantityNew = this.orderDetail.quantity + 1;
    const orderDetail: OrderDetailBodyData = {
      ...this.orderDetail,
      productId: this.orderDetail.product.id,
      quantity: quantityNew,
      totalPrice: this.orderDetail.product.price * quantityNew
    }
    console.log("new order Detail after decrease:", orderDetail);
    this.orderService.updateOrderDetail(OrderDetailId, orderDetail).subscribe(
      (res) => {
        console.log(res);
        this.refresh.emit(OrderDetailId);
        this.updateOrder(this.order);
        this.refresh.emit(OrderDetailId);
      }, (err) => {
        console.log(err);
      }
    )
  }
}
