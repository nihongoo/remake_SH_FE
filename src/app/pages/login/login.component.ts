
import { Component} from '@angular/core';
import {FormsModule} from '@angular/forms';
import { UserService } from '../../../shared/services/user/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  accountForm = {
    "email": "",
    "password": ""
  };

  constructor(private readonly userService: UserService){}
  
  handleSubmit() {
    this.userService.login(this.accountForm).subscribe(
      (res) => {
        console.log(res);
        
      },
      (err) => {
        console.log("denied");
        
      }
    )
  }
}
