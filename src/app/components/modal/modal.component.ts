import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { Product } from "../../../shared/interfaces/product.interface";
import { OrderService } from "../../../shared/services/order/order.service";
import { Order, OrderBodyData, OrderDetail } from "../../../shared/interfaces/order.interface";
import { ActivatedRoute } from '@angular/router';
import { ToasterService } from '../../toastr/toaster.service';
import { TableService } from '../../../shared/services/table/table.service';
import { Table } from '../../../shared/interfaces/table.interface';
import { FormsModule } from '@angular/forms';
import { CustomCurrencyPipe } from '../../../shared/pipes/customCurrency.pipe';
import { Tables } from '../../../shared/interface';
import { WebsocketService } from '../../../shared/services/websocket/websocket.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [FormsModule, CustomCurrencyPipe],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent implements OnInit, OnDestroy {

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public product: Product,
    private readonly orderService: OrderService,
    private route: ActivatedRoute,
    private toastrService: ToasterService,
    private tableService: TableService,
    private webSocketService: WebsocketService
  ) { }

  private messageSub!: Subscription;

  note: string = "";

  date: Date = new Date(Date.now() + 7 * 60 * 60 * 1000);

  currentDate: string = "";

  quantity: number = 1;

  tableId: string = "";

  orderId: string = "";

  orderDetailList: OrderDetail[] = [];

  orderDetail: OrderDetail = {
    id: "",
    orderId: "",
    product: {
      id: '',
      name_en: '',
      name_vn: '',
      price: 0,
      status: false,
      category: {
        id: '',
        name_en: '',
        name_vn: '',
        destination: undefined
      }
    },
    quantity: 0,
    status: "PENDING",
    totalPrice: 0,
    note: "",
    discount: 0,
    destination: undefined
  }

  table?: Table;

  order: Order = {
    id: "",
    completedAt: this.date,
    createdAt: this.date,
    finalPrice: 0,
    orderDetails: this.orderDetailList,
    paymentedAt: this.date,
    paymentMethod: "TRANSFER",
    status: "UNCHECKED",
    table: {
      id: '',
      name: '',
      categoryId: '',
      status: 'UNSET'
    },
    totalPrice: 0,
    discountPrice: 0,
    customerId: "",
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF'
    }
  }

  ngOnInit(): void {
    this.webSocketService.connect("");
    this.webSocketService.onMessage().subscribe(message => {
      console.log("customer hello");
    }
    )
    if (localStorage.getItem("orderId") === null) {
      const orderBodyData: OrderBodyData = {
        id: "",
        tableId: "",
        userId: "67ef64b4cb41160882da5002",
        totalPrice: 0,
        discountPrice: 0,
        finalPrice: 0,
        customerId: "0123456789",
        paymentMethod: "CASH",
        createdAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
        paymentedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() + 7 * 60 * 60 * 1000),
        status: "UNCHECKED"
      }
      this.orderService.createOrder(orderBodyData).subscribe(
        (res) => {
          this.orderId = res.data.id;
        }
      )
    } else {
      const id = localStorage.getItem("orderId");
      if (id !== null) {
        this.orderService.getOderByIdObservable(id).subscribe(
          (res) => {
            if (res.data.status === "CHECKED") {
              localStorage.removeItem("orderId");
              localStorage.removeItem("tableId");
              this.toastrService.info("Thông báo", "Quý khách vui lòng quét mã QR bàn");
            }
          }, (err) => {
            console.log(err);

          }
        )
      }
    }
    const tableId = this.route.snapshot.queryParamMap.get('tableId');
    if (tableId !== null) {
      this.tableService.getTableById(tableId).subscribe(
        (res) => {
          this.table = res.data;
        }, (err) => {
          console.log(err);
          
        }
      )
      
    }
  }
  sendMessage() {
    this.webSocketService.sendMessage("orderDetail");
  }
  ngOnDestroy(): void {
    // this.webSocketService.disconnect();
  }
  
  handleQuantityChange(id: string): number {
    if (id == 'minus') {
      if (this.quantity <= 1) {
        return this.quantity = 1;
      }
      return this.quantity -= 1;
    } else if (id == 'plus') {
      return this.quantity += 1;
    }

    return this.quantity;
  }

  handleClick(): void {
    if (this.isTableIdExisted()) {
      if (!this.isAlreadyExisted("orderDetail")) {
        localStorage.setItem("orderDetail", JSON.stringify([]));
      }
      if (!this.isAlreadyExisted("orderId")) {
        localStorage.setItem("orderId", this.orderId);
      }
      this.createOrderDetail(this.product, this.quantity);
      this.sendMessage();
    } else {
      this.toastrService.info('Thông báo', 'Vui lòng quét mã QR bàn!')
    }
  }

  isTableIdExisted() {
    const tableIdLocal = localStorage.getItem('tableId')
    if (this.table?.status === "UNSET" && !tableIdLocal) {
      localStorage.setItem('tableId', this.table.id)
      const tableUpdate: Tables = {
        ...this.table,
        status: "SET"
      }
      this.tableService.updateTable(this.table.id, tableUpdate).subscribe(
        (res) => {
        }, (err) => {
          console.log(err);

        }
      )
    }
    const tableId = localStorage.getItem('tableId')
    if (tableId) {
      return true;
    } else {
      return false;
    }
  }

  createOrderDetail(product: Product, quantity: number) {
    const listString = localStorage.getItem("orderDetail");
    const orderId = localStorage.getItem("orderId");
    if (listString === null || orderId === null) {
      return;
    }
    const list = JSON.parse(listString);
    this.orderDetailList = list;

    let isProductExist = false;
    this.orderDetailList.map((orderDetail) => {
      if (orderDetail.product.id === product.id) {
        isProductExist = true;
        return;
      }
    })
    if (!isProductExist) {

      const orderDetailId = Date.now().toString();
      const orderDetail: OrderDetail = {
        id: orderDetailId,
        orderId: orderId,
        product: product,
        quantity: quantity,
        status: "PENDING",
        totalPrice: quantity * product.price,
        note: this.note,
        destination: undefined
      }

      this.orderDetailList.push(orderDetail);
      localStorage.setItem("orderDetail", JSON.stringify(this.orderDetailList));
      this.toastrService.success("Thông báo", "Thêm thành công!");


    } else {
      this.orderDetailList.map(orderDetail => {
        if (orderDetail.product.id === product.id) {
          orderDetail.quantity += quantity
          orderDetail.totalPrice = orderDetail.quantity * product.price
        }
      })
      localStorage.setItem("orderDetail", JSON.stringify(this.orderDetailList));
      this.toastrService.success("Thông báo", "Thêm thành công!");

    }

  }

  // createOrder(orderDetail: OrderDetail[]) {
  //   this.tableId = this.route.snapshot.queryParamMap.get('tableId') || "";
  // }

  // updateOrder(orderDetail: OrderDetail[]): Order {
  //   const orderUpdated: Order = {
  //     ...this.order,
  //     id: this.orderId,
  //     orderDetails: orderDetail,
  //   }
  //   localStorage.setItem("order", JSON.stringify(orderUpdated));

  //   return orderUpdated;
  // }

  isAlreadyExisted(item: string): boolean {
    if (!localStorage.getItem(item)) {
      return false;
    }
    return true;
  }



}
