import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { DashboardService } from '../../../../../shared/services/dashboard/dashboard.service';
import { Dashboard } from '../../../../../shared/interfaces/dashboard.interface';
import { CountUpModule } from 'ngx-countup';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatIconModule, RouterLink, CountUpModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  route = '';
  totalCount: Dashboard | undefined;
  constructor(private router: Router,
    private dashboardService: DashboardService
  ) {
  }

  ngOnInit(): void {
    const currRoute = this.router.url.split('/');
    this.route = currRoute[2];

    this.getTotalCount();
  }

  getTotalCount() {
    this.dashboardService.totalCount().subscribe(
      (res) => {
        if (res.statusCode === "SUCCESS") {
          this.totalCount = res.data;
        }
      }
    )
  }

}
