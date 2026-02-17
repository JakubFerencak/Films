import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  url = environment.webSocketURL;
  socket!: WebSocket;

  constructor() { }

  connect(){
    this.socket = new WebSocket(this.url);
  }

}
