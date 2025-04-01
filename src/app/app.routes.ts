import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MenuComponent } from './components/menu/menu.component';
import { OrderedItemsComponent } from './pages/ordered-items/ordered-items.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'orderedItems',
    component: OrderedItemsComponent
  }
];
