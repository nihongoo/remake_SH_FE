import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    RouterModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  languages: string[] = ["EN", "VN"];
  language = this.languages[0];

  onDropdownChange(value: string) {
    this.language = value
  }
}
