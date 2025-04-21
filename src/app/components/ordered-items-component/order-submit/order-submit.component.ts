import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Order, OrderBodyData } from '../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../shared/services/order/order.service';
import { Table } from '../../../../shared/interfaces/table.interface';

@Component({
  selector: 'app-order-submit',
  standalone: true,
  imports: [],
  templateUrl: './order-submit.component.html',
  styleUrl: './order-submit.component.scss'
})
export class OrderSubmitComponent {
  @Output() submit = new EventEmitter();
  @Input() total = 0;
  @Input() totalTerm = 0;
  @Input() table!: Table;
  @Input() filterType = ""
  
  handleSubmit() {
    this.submit.emit();
  }

}
