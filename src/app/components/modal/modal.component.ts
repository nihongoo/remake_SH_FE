import { Component, Inject, OnChanges, SimpleChanges } from '@angular/core';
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
export class ModalComponent implements OnChanges {

  constructor(
    @Inject(MAT_BOTTOM_SHEET_DATA) public product: Product,
    private readonly orderService: OrderService
  ) {}

  date: Date = new Date();

  quantity: number = 1;

  ngOnChanges(changes: SimpleChanges): void {}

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
    console.log("product received: ", this.product);
    console.log("this.quantity: ", this.quantity);

    // this.orderService.createOrderDetail(this.product, this.quantity);
  }


}
