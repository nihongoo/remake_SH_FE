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
import { StaffDashboardComponent } from './pages/staff/staff-dashboard/staff-dashboard.component';
import { LogoutComponent } from './pages/logout/logout.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'orderedItems',
        component: OrderedItemsComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'staff',
        component: StaffComponent,
        children: [
            {
                path: '',
                component: StaffDashboardComponent
            },
            {
                path: 'table',
                component: StaffTableComponent
            },
            {
                path: 'order',
                component: StaffOrderComponent
            },
            {
                path: 'order/bill/:id',
                component: BillComponent
            }
        ]
    },
    {
        path: 'register',
        component: RegisterComponent
    },

    {
        path: 'kitchen',
        component: KitchenComponent
    },
    {
        path: 'logout',
        component: LogoutComponent
    }
];
