import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.scss'
})
export class StaffComponent implements OnInit{
  constructor(private router: Router){}
  ngOnInit(): void {
    if (localStorage.getItem('role')==="KITCHEN") {
      this.router.navigate(['kitchen'])
    }else if (localStorage.getItem('role')!=="STAFF") {
      this.router.navigate([''])
    }
  }
  

}
