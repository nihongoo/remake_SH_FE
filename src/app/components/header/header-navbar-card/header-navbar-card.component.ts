import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Output() closeModel = new EventEmitter()

  constructor(private router: Router){}
  logout() {
    localStorage.removeItem('role');
    localStorage.removeItem('token');
    this.handleCloseModel();
    this.router.navigate(['/'])
  }

  handleCloseModel() {
    this.closeModel.emit();
  }
}
