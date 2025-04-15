import { Component, OnInit } from '@angular/core';
import { BillDetailComponent } from "../../../../components/staff-component/bill-detail/bill-detail.component";
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { Order, OrderBodyData, OrderDetail } from '../../../../../shared/interfaces/order.interface';


@Component({
  selector: 'app-bill',
  standalone: true,
  imports: [BillDetailComponent],
  templateUrl: './bill.component.html',
  styleUrl: './bill.component.scss'
})
export class BillComponent implements OnInit {
  cash = "cash-h";
  bank = "";
  order: Order = {
    id: "",
    table: {
      id: "",
      name: "",
      category: "NORMAL",
      status: "UNSET"
    },
    user: {
      id: "",
      email: "",
      name: "",
      password: "",
      phone: "",
      role: "STAFF"
    },
    totalPrice: 0,
    finalPrice: 0,
    discountPrice: 0,
    paymentMethod: "CASH",
    createdAt: new Date,
    paymentedAt: new Date,
    completedAt: new Date,
    status: "CHECKED",
    orderDetails: []
  };

  constructor(private route: ActivatedRoute, private orderService: OrderService,private router: Router) {

  }

  ngOnInit(): void {
    if (this.route.snapshot.paramMap.get('id') === null) {
      console.log("no params");
    } else {
      const id = this.route.snapshot.paramMap.get('id')
      if (id) {
        this.orderService.getOderByIdObservable(id).subscribe(
          (res) => {
            this.order = res.data
            console.log(this.order);
            
          },
          (err) => {
            console.log(err);
            
          }
        )
      } else {
        console.log("id is null");
        
      }
    }

  }
  
  

  
  handleSubmit(orderId: any) {
    const orderBodyData: OrderBodyData = {
      id: orderId,
      tableId: this.order.table.id,
      userId: "67ef64b4cb41160882da5002",
      totalPrice: this.order.totalPrice,
      discountPrice: this.order.discountPrice,
      finalPrice: this.order.finalPrice,
      paymentMethod: this.order.paymentMethod,
      createdAt: this.order.createdAt,
      paymentedAt: this.order.paymentedAt,
      completedAt: this.order.completedAt,
      status: "CHECKED"
    }
    this.orderService.updateOrderById(orderId, orderBodyData).subscribe(
      (res) => {
        console.log(res);
        alert("Xác nhận thành công!");
        this.router.navigate(['/staff/order']);
      }, (err) => {
        console.log(err);
      }
    )

  }
  handleClick(payment: string, orderId: string) {




    const orderBodyData: OrderBodyData = {
      id: orderId,
      tableId: this.order.table.id,
      userId: "67ef64b4cb41160882da5002",
      totalPrice: this.order.totalPrice,
      discountPrice: this.order.discountPrice,
      finalPrice: this.order.finalPrice,
      paymentMethod: this.order.paymentMethod,
      createdAt: this.order.createdAt,
      paymentedAt: this.order.paymentedAt,
      completedAt: this.order.completedAt,
      status: this.order.status
    }

    if (payment === "cash") {
      orderBodyData.paymentMethod = "CASH";
      this.cash = "cash-h";
      this.bank = "";
    } else {
      orderBodyData.paymentMethod = "TRANSFER";
      this.bank = "bank-h";
      this.cash = "";
    }
    this.orderService.updateOrderById(orderBodyData.id, orderBodyData).subscribe(
      (res) => {
        console.log(res);
      }, (err) => {
        console.log(err);

      }
    );

  }

}
