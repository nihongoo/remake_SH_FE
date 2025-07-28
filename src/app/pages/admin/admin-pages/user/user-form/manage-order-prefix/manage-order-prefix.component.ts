import { ChangeDetectorRef, Component, Inject } from '@angular/core';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NZ_MODAL_DATA, NzModalRef, NzModalService } from 'ng-zorro-antd/modal';
import { NzTableModule } from 'ng-zorro-antd/table';
import { OrderPrefixFormAddComponent } from './order-prefix-form-add/order-prefix-form-add.component';
import { OrderPrefixService } from '../../../../../../../shared/services/order-prefix/order-prefix.service';
import { OrderPrefixResponse } from '../../../../../../../shared/interfaces/order-prefix.interface';

@Component({
  selector: 'app-manage-order-prefix',
  standalone: true,
  imports: [NzTableModule, NzButtonModule, NzIconModule],
  templateUrl: './manage-order-prefix.component.html',
  styleUrl: './manage-order-prefix.component.scss',
})
export class ManageOrderPrefixComponent {
  constructor(
    @Inject(NZ_MODAL_DATA) public data: any,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef,
    private prefixService: OrderPrefixService,
  ) {}

  prefix?: OrderPrefixResponse;

  ngOnInit(): void {
    this.prefix = this.data.prefix;
    this.getOrderPrefix();
  }
 
  getOrderPrefix() {
    this.prefixService.getOrderPrefix().subscribe((res) => {
      this.prefix = res.data;
    });
  }
  openAddFormPrefix() {
    const modalRef = this.modal.create({
      nzTitle: 'Tên tiền tố hóa đơn',
      nzFooter: null,
      nzContent: OrderPrefixFormAddComponent,
      nzClosable: true,
    });
    modalRef.afterClose.asObservable().subscribe((result) => {
      
      if (result) {
        this.prefix = result;
        console.log(this.prefix);
        
        this.cdr.detectChanges();
      }
    });
  }
}
