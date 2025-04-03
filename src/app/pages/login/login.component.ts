import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule , FormGroup} from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  accountForm = new FormGroup({
    name: new FormControl(''),
    password: new FormControl('')

  });
  
  handleSubmit() {
    console.log(this.accountForm.value.name + "|" + this.accountForm.value.password);
    
  }
}
