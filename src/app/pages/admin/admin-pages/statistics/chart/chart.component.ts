import { AfterViewInit, Component, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import {
  Chart,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartType,
  ChartData,
  BarController
} from "chart.js";

Chart.register(BarElement, CategoryScale, LinearScale, BarController, Title, Tooltip, Legend);

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss'
})
export class ChartComponent implements OnChanges,AfterViewInit{
  @ViewChild('chart') barCanvas!: ElementRef;
  barChart: any;
  @Input() quantityList: number[] = [];
  @Input() labelList: string[] = [];

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.quantityList);
    
    if (!this.barChart) {
      return;
    }
    this.barChart.data.labels = this.labelList;
    this.barChart.data.datasets[0].data = this.quantityList;
    this.barChart.update()

      
  }

  ngAfterViewInit(): void {
    this.barChart = new Chart(this.barCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels: this.labelList,
        datasets: [
          {
            label: 'Số lượng món đã bán ',
            data: this.quantityList,
            backgroundColor: 'rgba(75, 192, 192, 0.5)',
            borderWidth: 1
          }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
          }
        }
      }
    });
  }
}
