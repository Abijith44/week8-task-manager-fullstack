import { Client, IMessage } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export const setupWebSocket = (onMessageReceived: (msg: any) => void) => {
    const client = new Client({
        webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
        onConnect: () => {
            client.subscribe('/topic/tasks', (message: IMessage) => {
                onMessageReceived(JSON.parse(message.body));
            });
        },
    });

    client.activate();
    return client;
};