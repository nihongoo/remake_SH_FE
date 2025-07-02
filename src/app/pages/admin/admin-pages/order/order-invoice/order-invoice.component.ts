import { Component, Inject, OnInit } from '@angular/core';
import { NZ_MODAL_DATA, NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { Order } from '../../../../../../shared/interfaces/order.interface';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf'
import { DatePipe } from '@angular/common';
import { CustomCurrencyPipe } from '../../../../../../shared/pipes/customCurrency.pipe';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSpinModule } from 'ng-zorro-antd/spin';
import '../../../../../../shared/fonts/Roboto_SemiCondensed-Regular-normal.js';
import autoTable from 'jspdf-autotable';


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
  ) {
    this.getQrCode();
  }
  url = '';
  loading = false;


  getQrCode() {
    this.orderService.getQrCodeBank().subscribe(
      res => {
        this.url = "/" + res.data[0].qrCodeUrl;
      }
    )
  }

  exportPDF() {
    const headers = [['Đơn giá', 'Số lượng', 'Tổng']];
    let data:any = [];
    this.order.orderDetails.map((detail) => {
      data.push([detail.productNameVn]);
      data.push([this.convertVND(detail.productPrice), detail.quantity, this.convertVND(detail.totalPrice)]);
    })
    const time = this.order.createdAt.toString().split('.')[0];
    const date = time.split('T')[0].split('-');
    const day = date[2];
    const month = date[1];
    const year = date[0];
    const dayTime = time.split('T')[1];

    const pdf = new jsPDF('p', 'mm', 'a5');
    let x = 10;
    let y = 10;
    console.log(pdf.getFontList());
    pdf.setFont('Roboto_SemiCondensed-Regular', 'normal')
    pdf.setFontSize(24);
    pdf.text('Hoá đơn bán hàng', x + 64, y, { align: 'center' });
    pdf.setFontSize(14);
    y += 10;
    pdf.text(`${day}-${month}-${year} ${dayTime}`, x + 64, y, { align: 'center' });
    y += 10;
    pdf.text(`Mã hóa đơn: ${this.order.id}`, x, y);
    y += 10;
    pdf.text(`Bàn: ${this.order.table.name}`, x, y);
    y += 10;
    pdf.text(`Người bán: ${this.order.user.name}`, x, y);
    y += 10;
    autoTable(pdf, {
      head: headers,
      body: data,
      headStyles: {
        font: 'Roboto_SemiCondensed-Regular',
        fontStyle: 'normal',
      },
      bodyStyles: {
        font: 'Roboto_SemiCondensed-Regular',
        fontStyle: 'normal',
      },
      startY: y,
      tableWidth: 128,
      margin: { left: 10, right: 10 }
    });
    y = (pdf as any).lastAutoTable.finalY + 10 || y + 10;
    if (y > (210 - 15)) {
      pdf.addPage('a5', 'p');
      y = 10;
    }
    pdf.text('Tổng thanh toán:', x, y);
    pdf.text(this.convertVND(this.order.totalPrice), x+128, y,{align:'right'});
    y += 10;
    if (y > (210 - 15)) {
      pdf.addPage('a5', 'p');
      y = 10;
    }
    pdf.text('Tiền khuyến mãi:', x, y);
    pdf.text(this.convertVND(this.order.discountPrice), x + 128, y, { align: 'right' });
    y += 10;
    if (y > (210 - 15)) {
      pdf.addPage('a5', 'p');
      y = 10;
    }
    pdf.text('Chiết khấu:', x, y);
    pdf.text(`${this.order.coupon}%`, x + 128, y, { align: 'right' });
    y += 10;
    if (y > (210 - 15)) {
      pdf.addPage('a5', 'p');
      y = 10;
    }
    pdf.text('Khách phải trả:', x, y);
    pdf.text(this.convertVND(this.order.finalPrice), x + 128, y, { align: 'right' });
    y += 10;
    if (y > (210-60)) {
      pdf.addPage('a5', 'p');
      y = 10;
    }
    

    let img = new Image()
    img.src = this.url
    pdf.addImage(img, 'png', 49, y, 50, 50);


    pdf.save(`${this.order.id}.pdf`);
  }

  convertVND(number: number) {
    let stringNumber = number.toString().split('');
    stringNumber = stringNumber.reverse();
    let vndString = '';
    stringNumber.forEach((vnd, index) => {
      index += 1;
      vndString += vnd;
      if (index%3===0&&index<stringNumber.length) {
        vndString += '.'; 
      }
    });
    return vndString.split('').reverse().join('');
  }




}
