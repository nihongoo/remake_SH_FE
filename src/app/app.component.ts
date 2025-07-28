import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { ToastrComponent } from './toastr/toastr.component';
import { WebsocketService } from '../shared/services/websocket/websocket.service';
import { AuthService } from '../shared/services/auth/auth.service';
import { AsyncPipe } from '@angular/common';
import { UserService } from '../shared/services/user/user.service';
import { LayoutService } from '../shared/services/layout/layout.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, ToastrComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'SafeHouse';
  constructor(
    private webSocketService: WebsocketService,
    public userService: UserService,
    private layoutService: LayoutService
  ) { }
 


  ngOnInit(): void {
    this.getLayout();
    this.webSocketService.connect('');
  }

  getLayout() {
    this.layoutService.getLayout().subscribe(
      res => {
        console.log(res);
        
        document.title = res.data.title;
        this.updateFavicon(res.data.logo_url);
      }
    )
  }
  updateFavicon(iconUrl: string) {
    const favicon: HTMLLinkElement | null = document.querySelector('#appFavicon');
    if (favicon && iconUrl !== '') {
      favicon.href = iconUrl;
    }
  }

  ngOnDestroy(): void {
    this.webSocketService.disconnect();   
  }
}
