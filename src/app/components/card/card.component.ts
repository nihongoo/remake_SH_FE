import { Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { OrderDetail } from '../../../shared/interfaces/order.interface';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent {
  @Input() processing = false;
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

}
