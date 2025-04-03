import { Component, Inject, OnChanges, SimpleChanges } from '@angular/core';
import { Item } from '../../../shared/interface';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';
import {Order} from "../../../shared/interfaces/order.interface";
import {Table} from "../../../shared/interfaces/table.interface";
import {User} from "../../../shared/interfaces/user.interface";

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent implements OnChanges {

  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public item: Item) {}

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
    console.log("order detail:", this.item);
  }
}
