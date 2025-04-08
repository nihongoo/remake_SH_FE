import { Component, OnInit } from '@angular/core';
import { StaffTableCardComponent } from '../../../components/staff-component/staff-table-card/staff-table-card.component';
import { MenuService } from '../../../../shared/services/menu.service';
import { CategoryTable, ListCategoryTables, Tables } from '../../../../shared/interface';

@Component({
  selector: 'app-staff-table',
  standalone: true,
  imports: [StaffTableCardComponent],
  templateUrl: './staff-table.component.html',
  styleUrl: './staff-table.component.scss'
})
export class StaffTableComponent implements OnInit {
  filterButton = '';
  constructor(private readonly menuService: MenuService) {

  }
  tableData:any = [];
  datas: CategoryTable[] = [];
  data: CategoryTable = {
    _id: '',
    name: '',
    level: 0,
    tables: []
  }
  tables: Tables[] = [];
  table: Tables = {
    _id: '',
    name: '',
    status: '',
    categoryId: '',
  };
  ngOnInit(): void {
    this.menuService.getDataTableCateObservable().subscribe(
      (res) => {
        this.tableData = res;
        console.log(this.tableData);
        
      },
      (err) => {
        console.error('Error fetching data', err);
      }
    );
  }

  isModelOpen = false;
  handleOnClick(id: string) {
    this.isModelOpen = true;
    console.log(id);
  }

  handleExitModel() {
    this.isModelOpen = false;
  }
  handleFilterClick(filterName: string) {
    console.log(filterName);
    
  }


}
