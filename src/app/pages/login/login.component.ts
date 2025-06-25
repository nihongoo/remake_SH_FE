import { Component, OnInit } from '@angular/core';
import {
  FormControl,
  ReactiveFormsModule,
  FormGroup,
  Validators,
} from '@angular/forms';
import { UserService } from '../../../shared/services/user/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToasterService } from '../../toastr/toaster.service';
import { report } from '../../../shared/message/report';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit {
  constructor(
    private readonly userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
    private toastr: ToasterService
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
          if (res.errors) {
            this.toastr.error(report.type.error, report.message.login_fail);
            return;
          }
          localStorage.setItem('token', res.data.access_token);
          this.userService.getCurrentUser().subscribe((res) => {
            localStorage.setItem('role', res.data.role);
            if (res.data.role === 'STAFF') {
              this.router.navigate(['staff']);
            } else if (res.data.role === 'KITCHEN') {
              this.router.navigate(['kitchen']);
            } else if (res.data.role === 'MANAGE') {
              this.router.navigate(['admin'])
            }
          });
        }
      );
    }
  }
  handleSubmit() {
    this.userService.login(this.loginForm.value).subscribe(
      (res) => {
        if (res.errors) {
          this.toastr.info(report.type.info, report.message.login_fail);
          return;
        }
        localStorage.setItem('token', res.data.access_token);
        this.userService.getCurrentUser().subscribe((res) => {
          localStorage.setItem('role', res.data.role);
          if (res.data.role === 'STAFF') {
            this.router.navigate(['staff']);
          } else if (res.data.role === 'KITCHEN') {
            this.router.navigate(['kitchen']);
          } else if (res.data.role === 'MANAGE') {
            this.router.navigate(['admin'])
          }
        });
      },
      (err) => {
        this.toastr.info(report.type.info, report.message.login_fail);
      }
    );
  }
}
