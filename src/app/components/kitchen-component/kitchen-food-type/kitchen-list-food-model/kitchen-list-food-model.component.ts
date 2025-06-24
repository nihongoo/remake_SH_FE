import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  OrderDetail,
  OrderDetail2,
  OrderDetailBodyData,
} from '../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { OrderDetailType } from '../../../../../shared/types/order.type';
import { WebsocketService } from '../../../../../shared/services/websocket/websocket.service';


@Component({
  selector: 'app-kitchen-list-food-model',
  standalone: true,
  imports: [],
  templateUrl: './kitchen-list-food-model.component.html',
  styleUrl: './kitchen-list-food-model.component.scss',
})
export class KitchenListFoodModelComponent implements OnInit {
  constructor(private orderService: OrderService,
    private webSocketService: WebsocketService
  ) { }

  @Output() decreaseQuantity = new EventEmitter();
  @Output() refresh = new EventEmitter();
  @Input() orderDetail: OrderDetail2 = {
    id: '',
    orderId: '',
    quantity: 0,
    productId: '',
    productNameEn: '',
    productNameVn: '',
    productPrice:0,
    totalPrice: 0,
    discount: 0,
    note: undefined,
    status: 'PROCESSING',
    destination: undefined,
    created_at: new Date(),
    remaining: 0
  };
  open = '';
  openArrow = '';

  quantityNotDone = 0;

  ngOnInit(): void {
    this.quantityNotDone = this.orderDetail.remaining || 0;
    console.log(this.quantityNotDone);
  }
  handleSubmit(orderDetail: OrderDetail2) {
    if (this.quantityNotDone<1) {
      return;
    }
    this.quantityNotDone--;
    this.decreaseQuantity.emit();
    let status:OrderDetailType = "PROCESSING";
    if (this.quantityNotDone<1) {
      status = "DONE"
    }

    const orderDetailBodyData: OrderDetail2 = {
      id: orderDetail.id,
      orderId: orderDetail.orderId,
      productId: orderDetail.productId,
      discount: orderDetail.discount,
      note: orderDetail.note,
      quantity: orderDetail.quantity,
      totalPrice: orderDetail.totalPrice,
      status: status,
      created_at: orderDetail.created_at,
      remaining: this.quantityNotDone,
      productNameEn: orderDetail.productNameEn,
      productNameVn: orderDetail.productNameVn,
      productPrice: orderDetail.productPrice,
      destination: orderDetail.destination
    };
    this.orderService
      .updateOrderDetail(orderDetail.id, orderDetailBodyData)
      .subscribe(
        (res) => {
          
          this.orderService.getOderByIdObservable(orderDetail.orderId).subscribe(
            (res) => {
              const time = new Date(Date.now());
              console.log("table",res);
              const modifyOrderDetail = {...orderDetail,table_name: res.data.table.name,time: time}
              const orderDetailString = JSON.stringify(modifyOrderDetail);
              
              this.webSocketService.sendMessage(`DONE;${time};${orderDetailString}`);
              if (status === "DONE") {
                this.refresh.emit(orderDetail);
              }
            }, (err) => {
              console.log(err);
            }
          )
        },
        (err) => {
          console.log(err);
        },
      );
  }
  handleClick() {
    if (this.open === '') {
      this.openArrow = 'open-arrow';
      this.open = 'open';
    } else {
      this.open = '';
      this.openArrow = '';
    }
  }
}
