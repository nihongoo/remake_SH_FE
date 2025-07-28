import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzDrawerModule, NzDrawerRef } from 'ng-zorro-antd/drawer';
import { CustomCurrencyPipe } from '../../../../shared/pipes/customCurrency.pipe';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { ActionService } from '../../../../shared/services/action/action.service';
import { NzModalModule, NzModalService } from 'ng-zorro-antd/modal';
import { UserService } from '../../../../shared/services/user/user.service';

@Component({
  selector: 'app-data-detail',
  standalone: true,
  imports: [
    NzDescriptionsModule,
    NzDrawerModule,
    DatePipe,
    CustomCurrencyPipe,
    NzListModule,
    NzButtonModule,
    NzModalModule
  ],
  templateUrl: './data-detail.component.html',
  styleUrl: './data-detail.component.scss'
})
export class DataDetailComponent implements OnInit{

  constructor(
    private actionService: ActionService,
    private modalService: NzModalService,
    public userService: UserService
  ) { }
  @Input() key: string = '';
  @Input() keyDetail: string = '';
  @Input() keyUpdate: string = '';
  @Input() name = '';
  @Input() titles:any[] = [];
  @Input() data: any;


  ngOnInit(): void {
  }
  
  getData(key:string,data:any) {
    if (!key) {
      return '';
    }
    
    const keys = key.split('.');
    let result = data;
    keys.forEach(item => {
      result = result[item];
    });
    return result;
  }
  deleteData(id: string) {
    
  }
  openData(data: any) {    
    this.modalService.create({
      nzTitle: this.name,
      nzContent: this.actionService.getAction()[this.key].component,
      nzData: data,
      nzFooter: null
    })
  }
  updateData(data:any) { 
    this.modalService.create({
      nzTitle: this.name,
      nzContent: this.actionService.getAction()[this.keyUpdate].component,
      nzData: data,
      nzFooter: null,
      nzWidth: 'fit-content'
    })
  }
}

