import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { ToastrComponent } from './toastr/toastr.component';
import { WebsocketService } from '../shared/services/websocket/websocket.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, ToastrComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit, OnDestroy {
  title = 'SafeHouse';
  constructor(private webSocketService: WebsocketService) {}
  ngOnInit(): void {
    this.webSocketService.connect('');
  }
  ngOnDestroy(): void {
    this.webSocketService.disconnect();
  }
}
