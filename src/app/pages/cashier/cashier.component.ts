import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { UserService } from '../../../shared/services/user/user.service';

@Component({
  selector: 'app-cashier',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterOutlet,
    NzIconModule,
    NzLayoutModule,
    NzMenuModule,
    NzBreadCrumbModule,
    NzButtonModule,
    NzToolTipModule,
    NzPopconfirmModule,
    NzDrawerModule,
  ],
  templateUrl: './cashier.component.html',
  styleUrl: './cashier.component.scss'
})
export class CashierComponent {
  constructor(
    private userService: UserService,
    private router: Router,
    private authService: AuthService
  ) { }
  isCollapsed = false;
  logout() {
    this.userService.logout().subscribe(
      (res) => {
        localStorage.removeItem('role');
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      },
      (err) => {
        localStorage.removeItem('role');
        localStorage.removeItem('token');
        this.router.navigate(['/login']);
      }
    );
  }
}
