import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { ServiceFee } from '../../../../../../shared/interfaces/order.interface';
import { report } from '../../../../../../shared/message/report';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { ToasterService } from '../../../../../toastr/toaster.service';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';

@Component({
  selector: 'app-service-fee',
  standalone: true,
  imports: [
    NzInputModule,
    FormsModule,
    CustomCurrencyPipe,
    NzButtonModule,
    NzIconModule,
    NzPopconfirmModule
  ],
  templateUrl: './service-fee.component.html',
  styleUrl: './service-fee.component.scss'
})
export class ServiceFeeComponent implements OnChanges{
  constructor(
      private orderService: OrderService,
      private toastr: ToasterService,
  ) { }
  
  @Input() serviceFee!: ServiceFee;
  @Output() refresh = new EventEmitter();

  feeName: String = '';
  feeValue: number = 0;

  isShowUpdate: boolean = false;
  selectedItemUpdate: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    this.feeName = this.serviceFee.name;
    this.feeValue = this.serviceFee.price;
  }

  handleEdit(id: string) {
    if (!this.feeValue) {
      return;
    }
    this.orderService.updateServiceFee(id, { name: this.feeName!==''?this.feeName:null, price: this.feeValue } as ServiceFee).subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Cập nhật phí dịch vụ thất bại');
          return;
        }
        this.toastr.success(report.type.success, report.message.blank, 'Cập phí dịch vụ thành công');
        this.feeName = '';
        this.feeValue = 0;
        this.isShowUpdate = false;
        this.refresh.emit();
      },
      err => {
        this.toastr.error(report.type.error, report.message.blank, 'Cập nhật phí dịch vụ thất bại');
      }
    )
  }

  showUpdate(id: string) {
    this.isShowUpdate = !this.isShowUpdate;
  }

  deleteServiceFee(id: string) {
    this.orderService.deleteServiceFee(id).subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Xoá thất bại');
          return;
        }
        this.toastr.success(report.type.success, report.message.blank, 'Xóa thành công');
        this.refresh.emit();
      },
      err => {
        this.toastr.error(report.type.error, report.message.blank, 'Xóa thất bại');
      }
    )
  }
  isChange() {
    if (this.feeName === this.serviceFee.name && this.feeValue === this.serviceFee.price) {
      return false;
    }
    return true;
  }
}
