import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ConfigModule,
    ClientsModule.registerAsync([
      {
        name: 'FORKLIFT_SERVICEs',
        imports: [ConfigModule],
        useFactory: async (configService: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            // urls: [
            //   `amqp://${configService.get('services.rabbitmq_host')}:${configService.get(
            //     'RABBITMQ_PASSWORD'
            //   )}@${configService.get('rabbitmq_host')}`,
            // ],
            urls: ['amqp://guest:guest@localhost:5672'],
            queue: 'forklift_queue',
            // queue: `${configService.get('RABBITMQ_QUEUE_NAME')}`,
            queueOptions: {
              durable: false,
            },
          },
        }),
        inject: [ConfigService],
      },
    ]),
    ClientsModule.register([
      {
        name: 'FORKLIFT_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'hero',
            brokers: ['localhost:9092'],
          },
          consumer: {
            groupId: 'forklift-consumer',
          },
        },
      },
    ]),
  ],
})
export class MessageBrokerModule {}
