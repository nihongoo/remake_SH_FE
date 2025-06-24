import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { OrderedItemsComponent } from './pages/ordered-items/ordered-items.component';
import { LoginComponent } from './pages/login/login.component';
import { StaffComponent } from './pages/staff/staff.component';
import { StaffTableComponent } from './pages/staff/staff-table/staff-table.component';
import { RegisterComponent } from './pages/register/register.component';
import { StaffOrderComponent } from './pages/staff/staff-order/staff-order.component';
import { BillComponent } from './pages/staff/staff-order/bill/bill.component';
import { KitchenComponent } from './pages/kitchen/kitchen.component';
import { AdminComponent } from './pages/admin/admin.component';
import { OrderComponent } from './pages/admin/admin-pages/order/order.component';
import { FoodComponent } from './pages/admin/admin-pages/food/food.component';
import { TableCategoryComponent } from './pages/admin/admin-pages/table-category/table-category.component';
import { TableComponent } from './pages/admin/admin-pages/table/table.component';
import { CategoryComponent } from './pages/admin/admin-pages/category/category.component';
import { UserComponent } from './pages/admin/admin-pages/user/user.component';
import { AdminGuardService } from '../shared/services/guard-route/admin/admin-guard.service';
import { DashboardComponent } from './pages/admin/admin-pages/dashboard/dashboard.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'orderedItems',
    component: OrderedItemsComponent,
  },
  {
    path: 'login',
    component: LoginComponent,
  },
  {
    path: 'staff',
    component: StaffComponent,
    canActivate: [AdminGuardService],
    data: { role: 'STAFF' },
    children: [
      {
        path: '',
        redirectTo: 'table',
        pathMatch: 'full',
      },
      {
        path: 'table',
        component: StaffTableComponent,
      },
      {
        path: 'order',
        component: StaffOrderComponent,
      },
      {
        path: 'order/bill/:id',
        component: BillComponent,
      },
    ],
  },
  // {
  //   path: 'register',
  //   component: RegisterComponent,
  // },

  {
    path: 'kitchen',
    component: KitchenComponent,
    canActivate: [AdminGuardService],
    data: { role: 'KITCHEN' },
  },
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AdminGuardService],
    data: {role: 'MANAGE'},
    children: [
      {
        path: 'order',
        component: OrderComponent,
      },
      {
        path: 'food',
        component: FoodComponent,
      },
      {
        path: 'table-category',
        component: TableCategoryComponent,
      },
      {
        path: "table",
        component: TableComponent
      },
      {
        path: "food-category",
        component: CategoryComponent
      },
      {
        path: 'user',
        component: UserComponent
      },
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: DashboardComponent
      }
    ]
  },
  {
    path: ':tableId',
    component: HomeComponent,
  },
];
