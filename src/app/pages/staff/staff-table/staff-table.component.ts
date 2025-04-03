import { Component } from '@angular/core';
import { StaffTableCardComponent } from '../../../components/staff-component/staff-table-card/staff-table-card.component';

@Component({
  selector: 'app-staff-table',
  standalone: true,
  imports: [StaffTableCardComponent],
  templateUrl: './staff-table.component.html',
  styleUrl: './staff-table.component.scss'
})
export class StaffTableComponent {
  tableData = [{
    _id:"67ee0564fcb93d7020697950",
    name: "VIP",
    category: "VIP",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697951"
    ,
    name: "S1",
    category: "SOFA",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697952"
    ,
    name: "S2",
    category: "SOFA",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697953"
    ,
    name: "B1",
    category: "BAR",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697954"
    ,
    name: "B2",
    category: "BAR",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697955"
    ,
    name: "B3",
    category: "BAR",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697956"
    ,
    name: "B4",
    category: "BAR",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697957"
    ,
    name: "B5",
    category: "BAR",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697958"
    ,
    name: "1",
    category: "NORMAL",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d7020697959"
    ,
    name: "2",
    category: "NORMAL",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d702069795a"
    ,
    name: "3",
    category: "NORMAL",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d702069795b"
    ,
    name: "4",
    category: "NORMAL",
    status: "UNSET"
  },
  {
    _id: 
       "67ee0564fcb93d702069795c"
    ,
    name: "5",
    category: "NORMAL",
    status: "UNSET"
  },
  {
    _id: "67ee093993cb213c13e80567",
    name: "VIP",
    category: "VIP",
    status: "pending",
    _class: "com.safehouse_BE.safehouse_be.model.Table"
  },
  {
    _id: "67ee0b881b43c23972686586",
    name: "test1",
    category: "VIP1",
    status: "pending",  
    _class: "com.safehouse_BE.safehouse_be.model.Table"
    }]
  
}
