import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  ReactiveFormsModule,
  FormGroup,
  Validators,
} from '@angular/forms';
import { UserService } from '../../../shared/services/user/user.service';
import { JsonPipe } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  constructor(
    private readonly userService: UserService,
    private router: Router,
    private route: ActivatedRoute
  ) { }
  loginForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  ngOnInit(): void {
    if (this.route.snapshot.queryParamMap.get('user_name') && this.route.snapshot.queryParamMap.get('password')) {
      const name = this.route.snapshot.queryParamMap.get('user_name')
      const password = this.route.snapshot.queryParamMap.get('password')
      const loginForm: FormGroup = new FormGroup({
        username: new FormControl(name),
        password: new FormControl(password),
      });
      this.userService.login(loginForm.value).subscribe(
        (res) => {
          localStorage.setItem('token', res.data.access_token);
          this.userService.getCurrentUser().subscribe((res) => {
            localStorage.setItem('role', res.data.role);
            if (res.data.role === 'STAFF') {
              this.router.navigate(['staff']);
            } else if (res.data.role === 'KITCHEN') {
              this.router.navigate(['kitchen']);
            }
          });
        },
        (err) => {
          console.log('denied');
        },
      );
    }
  }
  handleSubmit() {
    this.userService.login(this.loginForm.value).subscribe(
      (res) => {
        localStorage.setItem('token', res.data.access_token);
        this.userService.getCurrentUser().subscribe((res) => {
          localStorage.setItem('role', res.data.role);
          if (res.data.role === 'STAFF') {
            this.router.navigate(['staff']);
          } else if (res.data.role === 'KITCHEN') {
            this.router.navigate(['kitchen']);
          }
        });
      },
      (err) => {
        console.log('denied');
      },
    );
  }
}
