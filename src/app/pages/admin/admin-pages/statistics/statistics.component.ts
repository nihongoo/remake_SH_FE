import { Component, OnInit } from '@angular/core';
import { ChartComponent } from './chart/chart.component';
import { FilterBarComponent } from '../../../../components/admin/filter-bar/filter-bar.component';
import { ProductService } from '../../../../../shared/services/product/product.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [
    ChartComponent,
    FilterBarComponent
  ],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.scss'
})
export class StatisticsComponent implements OnInit {

  constructor(
    private productService: ProductService
  ) { }
  data: {
    product_name_en: string;
    product_name_vn: string;
    quantity: number;
  }[] = [];
  quantityData: number[] = [];
  labelData: string[] = [];

  //Query options
  sort: 'ASC' | 'DESC' = 'DESC';
  start: string = '';
  end: string = '';

  ngOnInit(): void {
    this.getStatiticsProduct();
  }

  getStatiticsProduct() {
    this.productService.getStatiticsProduct(this.start, this.end, this.sort).subscribe(
      res => {
        if (res.errors) {
          this.data = [];
          this.quantityData = [];
          this.labelData = [];
          return;
        }
        this.data = res.data;
        this.quantityData = res.data.map(data => { return data.quantity });
        this.labelData = res.data.map(data => { return data.product_name_vn });
      },
      err => {
        console.log(err);
      }
    )
  }
  onChangeSort($event: any) {
    if (!$event || $event === 'down') {
      this.sort = 'DESC';
    } else if ($event === 'up') {
      this.sort = 'ASC';
    }
    this.getStatiticsProduct();
  }
  onChangeDate($event: { start: Date, end: Date }) {
    const formater = new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
    this.start = '';
    this.end = '';
    if ($event.start) {
      this.start = formater.format($event.start) + ' ' + '00:00:00'
    }
    if ($event.end) {
      this.end = formater.format($event.end) + ' ' + '23:59:59';
    }
    this.getStatiticsProduct();
  }
}
