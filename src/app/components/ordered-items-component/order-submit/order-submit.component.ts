import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Table } from '../../../../shared/interfaces/table.interface';
import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';

@Component({
  selector: 'app-order-submit',
  standalone: true,
  imports: [CustomCurrencyPipe],
  templateUrl: './order-submit.component.html',
  styleUrl: './order-submit.component.scss',
})
export class OrderSubmitComponent {
  @Output() submit = new EventEmitter();
  @Input() total = 0;
  @Input() totalTerm = 0;
  @Input() table!: Table;
  @Input() filterType = '';
  @Input() language = 'VN';
  @Input() loading = false;

  handleSubmit() {
    this.submit.emit();
  }
}
