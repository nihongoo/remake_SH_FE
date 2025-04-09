import { Component } from '@angular/core';
import { StaffCardFunctionComponent } from '../../components/staff-component/staff-card-function/staff-card-function.component';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [StaffCardFunctionComponent, RouterLink],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.scss'
})
export class StaffComponent {

}
