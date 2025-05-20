import {
  Component,
  DoCheck,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import { HeaderNavbarCardComponent } from './header-navbar-card/header-navbar-card.component';
import { OrderService } from '../../../shared/services/order/order.service';
import { UserService } from '../../../shared/services/user/user.service';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule,
    HeaderNavbarCardComponent,
    MatButtonModule,
    MatMenuModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, DoCheck {
  role = '';
  orderDetail: any[] = [];
  orderDetailNumber: number = 0;
  constructor(
    private orderService: OrderService,
    private userService: UserService,
  ) {}
  numberOrder: number = 0;
  ngOnInit(): void {}

  hidden = false;
  ngDoCheck(): void {
    const orderDetailString = localStorage.getItem('orderDetail') || '[]';
    const role = localStorage.getItem('role') || '';
    this.role = role;
    this.orderDetail = JSON.parse(orderDetailString);
    let detailNumber = 0;
    this.orderDetail.map((f) => detailNumber++);
    this.orderDetailNumber = detailNumber;
    if (role === 'STAFF') {
      this.listFuction = this.staffFuction;
      this.hidden = true;
    }
    if (role === 'KITCHEN') {
      this.listFuction = this.kitchenFuction;
      this.hidden = true;
    }
    if (role !== 'STAFF' && localStorage.getItem('role') !== 'KITCHEN') {
      this.listFuction = this.homeFuction;
      this.hidden = false;
    }
  }
  listFuction: any = [];
  staffFuction = [
    {
      id: 1,
      name: 'Bàn',
      className: 'fa-solid fa-utensils',
      link: '/staff/table',
    },
    {
      id: 2,
      name: 'Đơn',
      className: 'bi bi-card-checklist',
      link: '/staff/order',
    },
    {
      id: 3,
      name: 'Đăng xuất',
      className: 'bi bi-person-fill',
    },
  ];
  homeFuction = [
    {
      id: 1,
      name: 'Chọn món',
      className: 'bi bi-person-fill',
      link: '/',
    },
  ];

  kitchenFuction = [
    {
      id: 1,
      name: 'Đăng xuất',
      className: 'bi bi-person-fill',
    },
  ];

  isModelOpen = false;
  handleClickNavbar() {
    if (this.isModelOpen === true) {
      this.isModelOpen = false;
    } else {
      this.isModelOpen = true;
    }
  }
  languages: string[] = ['EN', 'VN'];
  language = this.languages[1];

  onDropdownChange(value: string) {
    this.language = value;
  }
  handleCloseModel() {
    this.isModelOpen = false;
  }
}
