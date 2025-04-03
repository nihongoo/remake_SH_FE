import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { OrderedItemsComponent } from './pages/ordered-items/ordered-items.component';
import { LoginComponent } from './pages/login/login.component';
import { StaffComponent } from './pages/staff/staff.component';
import { StaffTableComponent } from './pages/staff/staff-table/staff-table.component';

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
        component: StaffComponent
    },
    {
        path: 'staff/table',
        component: StaffTableComponent
    }
];
