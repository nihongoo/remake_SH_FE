import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../shared/services/user/user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  constructor(private readonly userService: UserService){}
  handleSubmit() {
    this.userService.register(this.accountForm).subscribe(
      (res) => {
        console.log(res.message);
      }
    )
    
  }
  accountForm = {
    "name": "",
    "email": "",
    "password": "",
    "phoneNumber": "",
    "role": ""
  }

}
