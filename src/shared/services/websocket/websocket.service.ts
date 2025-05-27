import { Injectable } from '@angular/core';
import { CompatClient, Stomp } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WebsocketService {
  private stompClient: CompatClient = {} as CompatClient;
  private messageSubject = new Subject<any>();

  constructor() {}

  connect(receiver: string) {
    if (receiver === '') {
      receiver = 'orderDetail';
    }
    try {
      const socket = new SockJS('/api/ws');
      this.stompClient = Stomp.over(socket);
      this.stompClient.connect({}, () => {
        this.stompClient.subscribe(
          `/safehouse/staff/${receiver}`,
          (message: any) => {
            const parsed = JSON.parse(message.body);
            this.messageSubject.next(parsed); // Gửi tin nhắn tới tất cả subscriber
          },
        );
      });
    } catch (error) {
      console.log(error);
    }
  }

  sendMessage(message: string) {
    if (message) {
      const chatMessage = {
        name: message,
      };
      this.stompClient.send(
        `/app/staff/orderDetail`,
        {},
        JSON.stringify(chatMessage),
      );
    }
  }

  disconnect() {
    if (this.stompClient) {
      this.stompClient.disconnect();
    }
  }

  // Các nơi khác có thể gọi để nhận tin nhắn
  onMessage(): Observable<any> {
    return this.messageSubject.asObservable();
  }
}
