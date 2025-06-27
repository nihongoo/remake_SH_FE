import { Component, Inject } from '@angular/core';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { Order } from '../../../../../../shared/interfaces/order.interface';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf'
import { DatePipe } from '@angular/common';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSpinModule } from 'ng-zorro-antd/spin';

@Component({
  selector: 'app-order-invoice',
  standalone: true,
  imports: [
    NzModalModule,
    DatePipe,
    CustomCurrencyPipe,
    NzButtonModule,
    NzSpinModule
  ],
  templateUrl: './order-invoice.component.html',
  styleUrl: './order-invoice.component.scss'
})
export class OrderInvoiceComponent {
  constructor(
    @Inject(NZ_MODAL_DATA) public order: Order,
    private orderService: OrderService,
    private modalRef: NzModalRef
  ) { 
    this.getQrCode();
  }
  url = '';
  loading = false;

  getQrCode() {
    this.orderService.getQrCodeBank().subscribe(
      res => {
        this.url = res.data[0].domain + res.data[0].qrCodeUrl;
      }
    )
  }
  exportPDF() {
    this.loading = true;
    console.log(this.loading);
    
    const invoiceContentElement = document.getElementById('order_pdf_export') as HTMLElement;
    this.modalRef.updateConfig({
      nzClosable: false,
      nzMaskClosable: false,
      nzKeyboard: false
    })

    html2canvas(invoiceContentElement, { useCORS: true, allowTaint: true }).then(canvas => {

      const imgData = canvas.toDataURL('image/png');

      const pageWidth = 148;
      const pageHeight = 210;

      const pdf = new jsPDF("p", "mm", "a5");

      pdf.addImage(imgData, 'PNG', 0, 0, pageWidth, pageHeight);

      pdf.save('invoice.pdf')
      this.loading = false
      this.modalRef.updateConfig({
        nzClosable: true,
        nzMaskClosable: true,
        nzKeyboard: true
      })

    })
  }

}
