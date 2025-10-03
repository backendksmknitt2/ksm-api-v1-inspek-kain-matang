import { Module, DynamicModule } from '@nestjs/common';

import { DgramService } from './dgram.service';

import { SocketOptions, BindOptions } from 'dgram';
import { createDgramProvider } from './dgram.provider';

@Module({
  providers: [DgramService],
  exports: [DgramService],
})
export class DgramModule {
  static forRoot(
    bindOptions: BindOptions = { address: '127.0.0.1', port: 4073 },
    socketOptions: SocketOptions = { type: 'udp4' },
    onMessage: () => void = () => {}
  ): DynamicModule {
    const providers = createDgramProvider(bindOptions, socketOptions, onMessage);
    console.log(providers);
    return {
      module: DgramModule,
      providers: [...providers],
      exports: [...providers],
    };
  }
}
