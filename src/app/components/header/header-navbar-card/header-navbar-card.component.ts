import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../../shared/services/user/user.service';

@Component({
  selector: 'app-header-navbar-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header-navbar-card.component.html',
  styleUrl: './header-navbar-card.component.scss',
})
export class HeaderNavbarCardComponent {
  @Input() className = '';
  @Input() name = '';
  @Input() link = '';
  @Output() closeModel = new EventEmitter();

  constructor(
    private router: Router,
    private userService: UserService,
  ) {}
  logout() {
    this.userService.logout().subscribe(
      (res) => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        console.log(res);

        this.handleCloseModel();
        this.router.navigate(['/login']);
      },
      (err) => {
        console.log(err);
      },
    );
  }

  handleCloseModel() {
    this.closeModel.emit();
  }
}
