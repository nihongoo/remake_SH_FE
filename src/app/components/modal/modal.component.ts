import { Component, Inject, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Item } from '../../../shared/interface';
import { MAT_BOTTOM_SHEET_DATA } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent implements OnChanges {
  // constructor(@Inject(MAT_BOTTOM_SHEET_DATA), public data: any) {}

  constructor(@Inject(MAT_BOTTOM_SHEET_DATA) public item: Item) {}

  // @Input() item: Item = {
  //   description_en: '',
  //   description_vi: '',
  //   price: 0,
  //   unit: '',
  //   quantity: undefined,
  //   weight: '',
  //   name_en: '',
  //   name_vi: ''
  // }

  quantity = 1;

  ngOnChanges(changes: SimpleChanges): void {
    this.quantity = 1;
  }

  handleQuantityChange(id: string): number {
    if (this.quantity < 0) {
      return 0;
    }

    if (id == 'minus') {
      return this.quantity = this.quantity - 1;
    } else if (id == 'plus') {
      return this.quantity = this.quantity + 1;
    }

    return this.quantity;
  }

}
