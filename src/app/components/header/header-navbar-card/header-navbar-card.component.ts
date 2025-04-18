import { Component, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-navbar-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header-navbar-card.component.html',
  styleUrl: './header-navbar-card.component.scss'
})
export class HeaderNavbarCardComponent {
  @Input() className = '';
  @Input() name = '';
  @Input() link = '';

  constructor(private router: Router){}
  logout() {
    localStorage.removeItem('role');
    localStorage.removeItem('token');
    this.router.navigate(['/'])
  }
}
