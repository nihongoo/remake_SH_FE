import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../../../../shared/services/order/order.service';
import { NzImageModule } from 'ng-zorro-antd/image'
import { NzModalModule, NzModalRef } from 'ng-zorro-antd/modal';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzUploadChangeParam, NzUploadModule, NzUploadXHRArgs } from 'ng-zorro-antd/upload';
import { api } from '../../../../../../shared/api';
import { AuthService } from '../../../../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-order-qr',
  standalone: true,
  imports: [
    NzImageModule,
    NzModalModule,
    NzButtonModule,
    NzIconModule,
    NzUploadModule
  ],
  templateUrl: './order-qr.component.html',
  styleUrl: './order-qr.component.scss'
})
export class OrderQrComponent implements OnInit {


  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private modal: NzModalRef
  ) { }
  auth = '';
  beDomain = `${api.apiUrl + api.admin}/qrcode/upload`
  url = '';
  ngOnInit(): void {
    this.auth = "Bearer " + this.authService.getToken() || ""
    this.getQrCodeBankImage()
  }

  getQrCodeBankImage() {
    this.orderService.getQrCodeBank().subscribe(
      res => {
        this.url = "/" + res.data[0].qrCodeUrl;

      }
    )
  }
  handleChange(info: NzUploadChangeParam): void {
    if (info.file.status !== 'uploading') {
      console.log(info.file, info.fileList);
    }
    if (info.file.status === 'done') {
      console.log(`${info.file.name} file uploaded successfully`);
      this.getQrCodeBankImage();

    } else if (info.file.status === 'error') {
      console.log(`${info.file.name} file upload failed.`);

    }
  }
  cancel() {
    this.modal.close();
  }
}
