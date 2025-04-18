import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Order, OrderBodyData, OrderDetail } from '../../../shared/interfaces/order.interface';
import { OrderService } from '../../../shared/services/order/order.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Output() refresh = new EventEmitter();
  @Input() processing = false;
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

  constructor(private orderService: OrderService){}

  handleDeleteTerm() {
    console.log(this.orderDetail.id);

    const newOrderDetailList = this.orderDetailList.filter(f =>
      f.id !== this.orderDetail.id
    )
    localStorage.setItem("orderDetail", JSON.stringify(newOrderDetailList))
  }

  handleDelete() {
    this.orderService.deleteOrderDetail(this.orderDetail.id).subscribe(
      (res) => {
        this.updateOrder()
      }, (err) => {
        console.log(err);
      }
    )
  }

  updateOrder() {
    const total = this.order.totalPrice - this.orderDetail.totalPrice;
    const discount = this.order.discountPrice - this.orderDetail.discount!;
    const orderBodyData: OrderBodyData = {
      id: this.order.id,
      tableId: this.order.table.id,
      userId: this.order.user.id,
      totalPrice: total,
      discountPrice: discount,
      finalPrice: total-discount,
      paymentMethod: this.order.paymentMethod,
      createdAt: this.order.createdAt,
      paymentedAt: this.order.paymentedAt,
      completedAt: this.order.completedAt,
      status: this.order.status
    }
    this.orderService.updateOrderById(orderBodyData.id, orderBodyData).subscribe(
      (res) => {
        console.log(res);
        
      }, (err) => {
        console.log(err);
        
      }
    )
    
  }
  decrease() {
    this.refresh.emit();
  }
  increase() {
    console.log("+");
    
  }

}
