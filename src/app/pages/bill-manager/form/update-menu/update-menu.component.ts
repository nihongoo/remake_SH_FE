import { ChangeDetectorRef, Component, EventEmitter, Inject, Input, Output } from '@angular/core';
import {
  Order,
  OrderDetail2,
  ServiceFee,
} from '../../../../../shared/interfaces/order.interface';
import { OrderService } from '../../../../../shared/services/order/order.service';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { ToasterService } from '../../../../toastr/toaster.service';
import { NZ_MODAL_DATA, NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { Subject, takeUntil } from 'rxjs';
import { DatePipe } from '@angular/common';
import { CustomCurrencyPipe } from '../../../../../shared/pipes/customCurrency.pipe';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { OrderInvoiceComponent } from '../../../admin/admin-pages/order/order-invoice/order-invoice.component';
import { report } from '../../../../../shared/message/report';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { FormsModule } from '@angular/forms';
import { NzInputNumberModule } from 'ng-zorro-antd/input-number';
import { OrderDetailComponent } from './order-detail/order-detail.component';
import { MenuService } from '../../../../../shared/services/menu.service';
import { Product } from '../../../../../shared/interfaces/product.interface';
import { NzInputModule } from 'ng-zorro-antd/input';
import { ServiceFeeComponent } from './service-fee/service-fee.component';

@Component({
  selector: 'app-update-menu',
  standalone: true,
  imports: [
    DatePipe,
    CustomCurrencyPipe,
    NzDrawerModule,
    NzListModule,
    NzBadgeModule,
    NzButtonModule,
    NzDescriptionsModule,
    NzPopconfirmModule,
    NzIconModule,
    NzModalModule,
    NzSelectModule,
    FormsModule,
    NzInputNumberModule,
    OrderDetailComponent,
    NzInputModule,
    NzSelectModule,
    CustomCurrencyPipe,
    ServiceFeeComponent
  ],
  templateUrl: './update-menu.component.html',
  styleUrl: './update-menu.component.scss',
})
export class UpdateMenuComponent {

  constructor(
    @Inject(NZ_MODAL_DATA) public data: Order,
    private orderService: OrderService,
    private productService: MenuService,
    private toastr: ToasterService,
    private modal: NzModalService,
    private cdr: ChangeDetectorRef
  ) { }
  private destroy$ = new Subject<void>();
  @Output() dataChange = new EventEmitter();

  selectedValue?: Product;
  value = 1;
  couponNewValue = 0;
  coupon = 0;
  products: Product[] = [];
  feeName: String = '';
  feeValue: number = 0;

  ngOnInit(): void {
    this.coupon = this.data.coupon;
    this.productService.getAllProducts().pipe(takeUntil(this.destroy$)).subscribe(
      (res) => {
        if (res.errors) {
          this.products = [];
        } else {
          this.products = res.data;
        }
      }
    )
  }
  deleteOrder(id: string) {
    this.orderService.deleteOrder(id).subscribe((res) => {
      if (res.statusCode === 'SUCCESS') {
        this.toastr.success(report.type.success, report.message.success);
      } else {
        this.toastr.error(report.type.error, report.message.error);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  openInvoice() {
    const order = this.data;

    this.modal.create({
      nzContent: OrderInvoiceComponent,
      nzData: order,
      nzFooter: null,
      nzClosable: false,
    });
  }
  addOrderDetail(orderId: string, product: Product) {
    const id = Date.now().toString();
    const body: OrderDetail2 = {
      id: id,
      orderId: orderId,
      created_at: new Date(),
      productId: product.id,
      productNameEn: product.name_en,
      productNameVn: product.name_vn,
      productPrice: product.price,
      quantity: this.value,
      remaining: 0,
      status: this.data.status === 'UNCHECKED' ? 'PROCESSING':'DONE',
      totalPrice: product.price * this.value,
      destination: product.category.destination || product.category.category?.destination,
    }
    this.orderService.createOrderDetail([body]).subscribe(
      res => {
        this.data.orderDetail = res.data;
        this.selectedValue = undefined;
        this.value = 1;
        this.updatePrice();
      }
    )
  }
  removeDetail(id: string) {
    this.data.orderDetail = this.data.orderDetail.filter(f => f.id !== id);
    this.updatePrice();
  }
  updateOrderDetail(orderDetail: OrderDetail2) {
    this.data.orderDetail = this.data.orderDetail.filter(f => f.id !== orderDetail.id);
    this.data.orderDetail.push(orderDetail);
    this.updatePrice();
  }
  updatePrice() {
    this.refreshData();
  }
  updateOrder(body: any) {
    this.orderService.updateOrderAdmin(this.data.id, body as Order)
      .subscribe(
        res => {
          if (res.errors) {
            this.toastr.error(report.type.error, report.message.blank, 'Cập nhật thất bại');
            return;
          }
          this.toastr.success(report.type.success, report.message.blank, 'Cập nhật thành công');
          this.refreshData();
        }
      )
  }
  isChangeCoupon() {
    if (this.coupon === this.data.coupon) {
      return true;
    }
    return false;
  }

  addServiceFee() {
    if (this.feeName.trim() === '' && !this.feeValue) {
      return;
    }
    this.orderService.updateOrderAdmin(this.data.id, { serviceFee: [{ name: this.feeName, price: this.feeValue, orderId: this.data.id }] } as Order).subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Thêm phí dịch vụ thất bại');
          return;
        }
        this.refreshData();
        this.feeName = '';
        this.feeValue = 0;
        this.toastr.success(report.type.success, report.message.blank, 'Thêm phí dịch vụ thành công');
      },
      err => {
        this.toastr.error(report.type.error, report.message.blank, 'Thêm phí dịch vụ thất bại');
      }
    )
  }

  refreshData() {
    this.orderService.getOderByIdObservable(this.data.id).subscribe(
      res => {
        if (res.errors) {
          this.toastr.error(report.type.error, report.message.blank, 'Tải hóa đơn thất bại');
          return;
        }
        this.data.serviceFee = res.data.serviceFee;
        this.data.totalPrice = res.data.totalPrice;
        this.data.finalPrice = res.data.finalPrice;
      }, err => {
        this.toastr.error(report.type.error, report.message.blank, 'Tải hóa đơn thất bại');
      }
    )
  }
}
