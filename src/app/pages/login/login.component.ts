import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule , FormGroup, Validators} from '@angular/forms';
import { UserService } from '../../../shared/services/user/user.service';
import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,JsonPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  constructor(private readonly userService: UserService, private router: Router){}
  loginForm: FormGroup = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required])

  });
  
  handleSubmit() {
    console.log(this.loginForm);
    
    this.userService.login(this.loginForm.value).subscribe(
      (res) => {
        console.log(res);
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        if (localStorage.getItem('role')==="KITCHEN") {
          this.router.navigate(['kitchen']);
        }
        if (localStorage.getItem('role')==="STAFF") {
          this.router.navigate(['staff']);
        }
        
        
      },
      (err) => {
        console.log("denied");
        
      }
    )
    
  }
}
