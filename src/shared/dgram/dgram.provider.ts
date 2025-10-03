import { rejects } from 'assert';
import { BindOptions, createSocket, SocketOptions } from 'dgram';
import { DGRAM_SOCKET } from './dgram.contant';

export const createDgramProvider = (
  bindOptions: BindOptions = { address: '127.0.0.1', port: 3000 },
  socketOptions: SocketOptions = { type: 'udp4' },
  onMessage: () => void = () => {}
) => [
  {
    provide: DGRAM_SOCKET,
    useFactory: () => {
      console.log('socketOptions:');
      console.log(socketOptions);
      const socket = createSocket(socketOptions);
      try {
        console.log('bindOptions');
        console.log(bindOptions);
        return new Promise((resolve) => socket.bind(bindOptions, () => resolve(socket)));
      } catch (error) {
        rejects(error);
      }
    },
  },
];
