import { Component, OnInit } from '@angular/core';
import { StaffTableCardComponent } from '../../../components/staff-component/staff-table-card/staff-table-card.component';

import { CategoryTable, Tables } from '../../../../shared/interface';
import { TableListFoodComponent } from "../../../components/staff-component/table-list-food/table-list-food.component";
import { TableService } from '../../../../shared/services/table/table.service';
import { Order, OrderBodyData, OrderDetail, OrderDetailBodyData } from '../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../shared/services/order/order.service';
import { Router } from '@angular/router';
import { ToasterService } from '../../../toastr/toaster.service';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-staff-table',
  standalone: true,
  imports: [StaffTableCardComponent, TableListFoodComponent],
  templateUrl: './staff-table.component.html',
  styleUrl: './staff-table.component.scss'
})
export class StaffTableComponent implements OnInit {
  tableId: string = '';
  order: Order = {
    id: "",
    completedAt: new Date(),
    createdAt: new Date(),
    finalPrice: 0,
    orderDetails: [],
    paymentedAt: new Date(),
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
    user: {
      id: '',
      name: '',
      email: '',
      password: '',
      phone: '',
      role: 'STAFF'
    }
  }

  orderDetailList: OrderDetail[] = [];
  orderDetailListFilter: OrderDetail[] = [];
  filterButton = 'pending-h';
  constructor(private tableService: TableService,
    private orderService: OrderService,
    private toastrService: ToasterService,
    private readonly bottomSheet: MatBottomSheet,
  ) {

  }
  categoryTableList: CategoryTable[] = [];

  ngOnInit(): void {
    this.tableService.getTableObservable().subscribe(
      (res) => {
        this.categoryTableList = res.data
      }
    )

  }

  isModelOpen = false;

  handleTableOnClick(table: Tables) {
    console.log(table);
    
  }
  handleOnClick(tableId: string) {
    this.tableId = tableId;
    this.isModelOpen = true;


    this.orderService.getOrderByTableId(tableId).subscribe(
      (res) => {
        if (res.data !== null) {
          this.order = res.data[0]
          this.orderService.getOrderDetail(res.data[0].id).subscribe(
            (res) => {
              this.orderDetailList = res.data;
              let typeFilter = ""
              if (this.filterButton === "pending-h") {
                typeFilter = "PENDING"
              } else if (this.filterButton === "processing-h") {
                typeFilter = "PROCESSING"
              } else if (this.filterButton === "done-h") {
                typeFilter = "DONE"
              }
              this.orderDetailListFilter = res.data.filter(f => f.status === typeFilter);
            }, (err) => {
              console.log(err);

            }
          )
        }
      }, (err) => {
        console.log(err);

      }
    )
  }

  handleExitModel() {
    this.isModelOpen = false;
    this.orderDetailList = [];
    this.orderDetailListFilter = [];
    this.filterButton = "pending-h";

  }
  handleFilterClick(filterName: string) {
    this.filterButton = filterName;
    if (this.filterButton === "pending-h") {
      this.orderDetailListFilter = this.orderDetailList.filter(f => f.status === "PENDING");
    } else if (this.filterButton === "processing-h") {
      this.orderDetailListFilter = this.orderDetailList.filter(f => f.status === "PROCESSING");
    } else {
      this.orderDetailListFilter = this.orderDetailList.filter(f => f.status === "DONE");
    }
  }

  handleSubmit() {
    this.orderDetailListFilter.map(f => {
      const orderDetailBodyData: OrderDetailBodyData = {
        id: f.id,
        orderId: f.orderId,
        productId: f.product.id,
        discount: f.discount,
        note: f.note,
        quantity: f.quantity,
        totalPrice: f.totalPrice,
        status: "PROCESSING",
      }
      this.orderService.updateOrderDetail(f.id, orderDetailBodyData).subscribe(
        (res) => {

          
          this.handleExitModel();

        }, (err) => {
          console.log(err);

        }
      )
    })
    this.toastrService.success('Thông báo', 'Xác nhận thành công!')
  }



  handleRefresh(filterButton: string) {
    if (this.filterButton === "pending-h") {
      this.orderDetailListFilter = this.orderDetailList.filter(f => f.status === "PENDING");
    } else if (this.filterButton === "processing-h") {
      this.orderDetailListFilter = this.orderDetailList.filter(f => f.status === "PROCESSING");
    } else {
      this.orderDetailListFilter = this.orderDetailList.filter(f => f.status === "DONE");
    }
    this.handleOnClick(this.tableId);

    this.orderService.getOrderDetail(this.order.id).subscribe(
      (res) => {
        
        let total = 0;
        let discount = 0;
        res.data.map(orderDetail => {
          if (orderDetail.discount) {
            discount += orderDetail.discount
          }
          total += orderDetail.totalPrice
        })
        const orderBodyData: OrderBodyData = {
          id: this.order.id,
          tableId: this.order.table.id,
          userId: this.order.user.id,
          totalPrice: total,
          discountPrice: discount,
          finalPrice: total - discount,
          paymentMethod: this.order.paymentMethod,
          createdAt: this.order.createdAt,
          paymentedAt: this.order.paymentedAt,
          completedAt: this.order.completedAt,
          status: this.order.status
        }
        this.orderService.updateOrderById(orderBodyData.id, orderBodyData).subscribe(
          (res) => {
          }, (err) => {
            console.log(err);

          }
        )

      }
    )
    
  }

}
