import {Component, Inject, OnInit} from '@angular/core';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import { Product } from "../../../shared/interfaces/product.interface";
import { OrderService } from "../../../shared/services/order.service";

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent implements OnInit {

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public product: Product,
    private readonly orderService: OrderService
  ) {}

  date: Date = new Date();

  currentDate: string = "";

  quantity: number = 1;

  ngOnInit(): void {
    const year = this.date.getFullYear();
    const month = (this.date.getMonth() + 1).toString().padStart(2, '0');
    const day = this.date.getDate().toString().padStart(2, '0');

    this.currentDate = year + month + day;

    this.orderService.setCurrentDate(this.currentDate);
  }

  handleQuantityChange(id: string): number {
    if (id == 'minus') {
      if (this.quantity <= 0) {
        return  this.quantity = 0;
      }
      return this.quantity -= 1;
    } else if (id == 'plus') {
      return this.quantity += 1;
    }

    return this.quantity;
  }

  handleClick():void {
    this.orderService.createOrderDetail(this.product, this.quantity);
  }

}
