import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzBreadCrumbModule } from 'ng-zorro-antd/breadcrumb';
import { UserService } from '../../../shared/services/user/user.service';
import { NzDrawerModule } from 'ng-zorro-antd/drawer';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzToolTipModule } from 'ng-zorro-antd/tooltip';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { AuthService } from '../../../shared/services/auth/auth.service';
import { LayoutService } from '../../../shared/services/layout/layout.service';

@Component({
  selector: 'app-admin',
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
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss',
})
export class AdminComponent implements OnInit {
  constructor(
    private userService: UserService,
    private router: Router,
    private authService: AuthService,
    private layoutService: LayoutService,
  ) {}
  isCollapsed = false;
  role = 'BILL-VIEWER';
  title = 'Title';
  logo = '';
  ngOnInit(): void {
    this.role = this.authService.getRole();
    // console.log(this.role);
    this.getLayout();
  }

  getLayout() {
    this.layoutService.getLayout().subscribe((res) => {
      this.title = res.data.title;
      this.logo = '/public/view/image/' + res.data.logo_url;
    });
  }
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
      },
    );
  }
}
