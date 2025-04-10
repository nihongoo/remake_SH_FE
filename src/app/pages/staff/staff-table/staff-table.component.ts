import { Component, OnInit } from '@angular/core';
import { StaffTableCardComponent } from '../../../components/staff-component/staff-table-card/staff-table-card.component';
import { MenuService } from '../../../../shared/services/menu.service';
import { CategoryTable, ListCategoryTables, Tables } from '../../../../shared/interface';
import { TableListFoodComponent } from "../../../components/staff-component/table-list-food/table-list-food.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-staff-table',
  standalone: true,
  imports: [StaffTableCardComponent, TableListFoodComponent],
  templateUrl: './staff-table.component.html',
  styleUrl: './staff-table.component.scss'
})
export class StaffTableComponent implements OnInit {
  pendingFood = [
    {
      name: "Cánh gà chiên mắm",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm1",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm2",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm3",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm4",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm5",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm6",
      quantity: 1
    },
    {
      name: "Cánh gà chiên mắm7",
      quantity: 1
    },
  ];
  processingFood = [
    {
      name: "Cánh gà chiên giòn",
      quantity: 1
    },
    {
      name: "Cánh gà chiên giòn1",
      quantity: 1
    },
    {
      name: "Cánh gà chiên giòn2",
      quantity: 1
    },
    {
      name: "Cánh gà chiên giòn3",
      quantity: 1
    },
  ];
  doneFood = [
    {
      name: "Bún đậu",
      quantity: 1
    },
    {
      name: "Bún đậu1",
      quantity: 1
    },
    {
      name: "Bún đậu2",
      quantity: 1
    },
  ]
  food: any = this.pendingFood;
  filterButton = 'pending-h';
  constructor(private readonly menuService: MenuService, private router: Router) {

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
    if (localStorage.getItem('role') === "KITCHEN") {
      this.router.navigate(['kitchen'])
    } else if (localStorage.getItem('role') !== "STAFF") {
      this.router.navigate([''])
    }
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
    this.filterButton = filterName;
    if (this.filterButton === "pending-h") {
      this.food = this.pendingFood;
    }else if(this.filterButton === "processing-h"){
      this.food = this.processingFood;
    } else {
      this.food = this.doneFood;
    }
      console.log(this.food);
    
    
  }


}
