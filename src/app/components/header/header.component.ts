import {
  Component,
  DoCheck,
  OnInit
} from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HeaderNavbarCardComponent } from './header-navbar-card/header-navbar-card.component';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { WebsocketService } from '../../../shared/services/websocket/websocket.service';
import { HeaderMessageComponent } from './header-message/header-message.component';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { UserService } from '../../../shared/services/user/user.service';
import { OrderService } from '../../../shared/services/order/order.service';
import { OrderDetail2 } from '../../../shared/interfaces/order.interface';
import { AuthService } from '../../../shared/services/auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule,
    HeaderNavbarCardComponent,
    MatButtonModule,
    MatMenuModule,
    HeaderMessageComponent,
    NzDropDownModule,
    NzButtonModule,
    NzIconModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, DoCheck {
  logout() {
    this.userService.logout().subscribe(
      res => {
        localStorage.removeItem('role');
        localStorage.removeItem('token');
        this.router.navigate(['/login']);

      },
      err => {
        localStorage.removeItem('role');
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }
    )
  }
  constructor(
    private webSocketService: WebsocketService,
    private userService: UserService,
    public orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) { }
  list = localStorage.getItem('orderDetail');
  role = '';
  orderDetail: OrderDetail2[] = [];
  orderDetailNumber: number = 0;
  numberOrder: number = 0;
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
      name: 'Thêm món',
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
  manageFuction = [
    {
      id: 1,
      name: 'Đăng xuất',
      className: 'bi bi-person-fill',
    },
  ];

  isModelOpen = false;
  languages: string[] = ['EN', 'VN'];
  language = this.languages[1];
  message: any[] = [];
  messageCount = 0;
  // pendingSound: HTMLAudioElement = new Audio();
  // doneSound: HTMLAudioElement = new Audio();
  ngOnInit(): void {
    const language = localStorage.getItem('language');
    if (!language) {
      localStorage.setItem('language', this.language);
    } else {
      this.language = language
      if (this.language === "EN") {
        this.homeFuction = [
          {
            id: 1,
            name: 'Add more',
            className: 'bi bi-person-fill',
            link: '/',
          },
        ]
      }
    }
    const role = localStorage.getItem('role') || '';
    this.role = role;


    if (sessionStorage.getItem('message')) {
      this.message = JSON.parse(sessionStorage.getItem('message') || '[]');
    }
    if (sessionStorage.getItem('messageCount')) {
      this.messageCount = JSON.parse(sessionStorage.getItem('messageCount') || '0');
    }
    // this.doneSound = new Audio('/notify_sound/done.mp3');
    // this.doneSound.load()
    // this.pendingSound = new Audio('/notify_sound/pending.mp3')
    // this.pendingSound.load();
    this.webSocketService.onMessage().subscribe(message => {
      const userRole = this.authService.getRole();
      const messageSub: string[] = message.name.split(";");
      console.log(message);

      if (message.name === "KITCHEN" && userRole === "KITCHEN") {
        console.log(1);
        this.notifyViaServiceWorker('Có món mới');
        // this.pendingSound.currentTime = 0;
        // this.pendingSound.play();
      }
      if (message.name === "PENDING" && userRole === "STAFF") {
        console.log(1);
        this.notifyViaServiceWorker('Có khách đặt món');
        // this.pendingSound.currentTime = 0;
        // this.pendingSound.play();
      }
      if (messageSub[0] === "DONE" && userRole === "STAFF") {
        console.log(2);
        this.notifyViaServiceWorker('Có món đã xong');
        // this.doneSound.currentTime = 0;
        // this.doneSound.play();

        const orderDetail = JSON.parse(messageSub[2]);
        const messageHeader: any = { ...orderDetail, time: messageSub[1] }
        this.message.push(messageHeader);
        this.message.sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime());

        this.messageCount++;
        sessionStorage.setItem("messageCount", JSON.stringify(this.messageCount));
        sessionStorage.setItem("message", JSON.stringify(this.message));
      }
    })
  }


  ngDoCheck(): void {
    // const orderDetailString = localStorage.getItem('orderDetail') || '[]';
    const role = localStorage.getItem('role') || '';
    this.role = role;
    // this.orderDetail = JSON.parse(orderDetailString);
    // let detailNumber = 0;
    // this.orderDetail.map((f) => detailNumber++);
    // this.orderDetailNumber = detailNumber;
    if (role === 'STAFF') {
      this.listFuction = this.staffFuction;
    }
    if (role === 'KITCHEN') {
      this.listFuction = this.kitchenFuction;
    }
    if (role === 'MANAGE') {
      this.listFuction = this.manageFuction;
    }
    if (role !== 'STAFF' && role !== 'KITCHEN' && role !== 'MANAGE') {
      this.listFuction = this.homeFuction;
    }
  }
  handleClickNavbar() {
    if (this.isModelOpen === true) {
      this.isModelOpen = false;
    } else {
      this.isModelOpen = true;
    }
  }

  onDropdownChange(value: string) {
    this.language = value;
    localStorage.setItem('language', this.language);
    window.location.reload();
    localStorage.setItem('language', this.language);
    window.location.reload();
  }
  handleCloseModel() {
    this.isModelOpen = false;
  }
  resetMessageCount() {
    this.messageCount = 0;
    sessionStorage.setItem("messageCount", JSON.stringify(this.messageCount));
  }

  notifyViaServiceWorker(message:string) {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register('/service-worker.js').then(function (registration) {
        console.log('Service worker registration successful with scope: ', registration.scope);
        registration.showNotification("SAFE HOUSE thông báo", {
          body: `${message}`,
        });
      }, function (err) {
        console.log('service worker registration failed ', err);
      }
      )
    }
  }
}
