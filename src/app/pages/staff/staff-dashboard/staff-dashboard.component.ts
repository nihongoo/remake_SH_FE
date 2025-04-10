import { Component } from '@angular/core';
import { StaffCardFunctionComponent } from '../../../components/staff-component/staff-card-function/staff-card-function.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-staff-dashboard',
  standalone: true,
  imports: [StaffCardFunctionComponent, RouterLink],
  templateUrl: './staff-dashboard.component.html',
  styleUrl: './staff-dashboard.component.scss'
})
export class StaffDashboardComponent {

}
