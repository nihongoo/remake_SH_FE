import { Component, Input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-staff-card-function',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './staff-card-function.component.html',
  styleUrl: './staff-card-function.component.scss'
})
export class StaffCardFunctionComponent {
  @Input() imgUrl = '';
  @Input() isHasReport = false;
}
