import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { UserService } from '../../../shared/services/user/user.service';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.scss',
})
export class StaffComponent implements OnInit {
  constructor(
    private router: Router,
    private userService: UserService,
  ) {}
  ngOnInit(): void {
    this.userService.getCurrentUser().subscribe(
      (res) => {
        if (res.data.role === 'KITCHEN') {
          this.router.navigate(['/kitchen']);
        }
      },
      (err) => {
        this.router.navigate(['/']);
      },
    );
  }
}
