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
    username: new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required])

  });
  
  handleSubmit() {
    
    this.userService.login(this.loginForm.value).subscribe(
      (res) => {
        localStorage.setItem('token', res.data.access_token)
        this.userService.getCurrentUser().subscribe(
          (res) => {
            localStorage.setItem('role', res.data.role);
            if (res.data.role === "STAFF") {
              this.router.navigate(['staff'])
            }else if (res.data.role === "KITCHEN") {
              this.router.navigate(['kitchen'])
            }
          }
        )
      },
      (err) => {
        console.log("denied");
        
      }
    )
    
    
  }
}
