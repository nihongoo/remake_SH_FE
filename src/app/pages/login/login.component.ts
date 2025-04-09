import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule , FormGroup, Validators} from '@angular/forms';
import { UserService } from '../../../shared/services/user/user.service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule,JsonPipe],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  constructor(private readonly userService: UserService){}
  loginForm: FormGroup = new FormGroup({
    email: new FormControl('',[Validators.required,Validators.email]),
    password: new FormControl('',[Validators.required, Validators.minLength(6)])

  });
  
  handleSubmit() {
    console.log(this.loginForm);
    
    this.userService.login(this.loginForm.value).subscribe(
      (res) => {
        console.log(res);
        localStorage.setItem('token', res.token);
        
      },
      (err) => {
        console.log("denied");
        
      }
    )
    
  }
}
