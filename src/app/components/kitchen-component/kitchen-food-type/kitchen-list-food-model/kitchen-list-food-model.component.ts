import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OrderDetail, OrderDetailBodyData } from '../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../shared/services/order/order.service';

@Component({
  selector: 'app-kitchen-list-food-model',
  standalone: true,
  imports: [],
  templateUrl: './kitchen-list-food-model.component.html',
  styleUrl: './kitchen-list-food-model.component.scss'
})
export class KitchenListFoodModelComponent {

  constructor(private orderService: OrderService){}

  @Output() refresh = new EventEmitter<string>()
  @Input() orderDetail: OrderDetail = {
    id: "",
    orderId: "",
    quantity: 0,
    product: {
      id: "",
      category: {
        id: "",
        name_en: "",
        name_vn: "",
        category: undefined,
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
    totalPrice: 0,
    discount: 0,
    note: undefined,
    status: "PROCESSING"
  };
  open = "";
  openArrow = ""
  handleSubmit(orderDetail: OrderDetail) {
    console.log("submit", orderDetail);
    const orderDetailBodyData: OrderDetailBodyData = {
      id: orderDetail.id,
      orderId: orderDetail.orderId,
      productId: orderDetail.product.id,
      discount: orderDetail.discount,
      note: orderDetail.note,
      quantity: orderDetail.quantity,
      totalPrice: orderDetail.totalPrice,
      status: "DONE",
    }
    this.orderService.updateOrderDetail(orderDetail.id, orderDetailBodyData).subscribe(
      (res) => {
        console.log(res);
        this.refresh.emit(orderDetail.id)

      }, (err) => {
        console.log(err);

      }
    )
    
  }
  handleClick() {
    if (this.open === "") {
      this.openArrow = "open-arrow";
      this.open = "open";
    } else {
      this.open = "";
      this.openArrow = "";
    }
  }

}
