import { Injectable, Type } from '@angular/core';
import { OrderInvoiceComponent } from '../../../app/pages/admin/admin-pages/order/order-invoice/order-invoice.component';
import { UpdateMenuComponent } from '../../../app/pages/bill-manager/form/update-menu/update-menu.component';

@Injectable({
  providedIn: 'root'
})
export class ActionService {

  constructor() { }

  getAction() {
    const action:{[key:string]: {component: Type<any>,inputs: unknown}} = {
      "invoice": {
        component: OrderInvoiceComponent,
        inputs: {},
      },
      "updateOrder": {
        component: UpdateMenuComponent,
        inputs: {},
      },
    }
    return action;
  }
}
