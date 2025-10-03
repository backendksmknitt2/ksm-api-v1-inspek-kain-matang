import { Module } from '@nestjs/common';

import { AppController } from '@app/app.controller';
import { AppService } from '@app/app.service';
import { AuthModule } from '@app/core/auth/auth.module';
import { DatabaseModule } from '@app/core/db/database.module';
import { CoreModule } from '@app/core/module';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './feature/users/users.module';
import typeormConfig from './core/db/typeorm/typeorm.config';
import { DBMigrationModule } from './feature/db-migration/db-migration.module';
import { AutoLoaderModule } from './shared/auto-loader/auto-loader.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [typeormConfig],
      envFilePath: ['config/.env'],
    }),
    // MessageBrokerModule,
    // ClientsModule.register([
    //   {
    //     name: 'FORKLIFT_SERVICE',
    //     transport: Transport.RMQ,
    //     options: {
    //       urls: ['amqp://guest:guest@localhost:5672'],
    //       queue: 'forklift_queue',
    //       queueOptions: {
    //         durable: false,
    //       },
    //     },
    //   },
    // ]),
    // ClientsModule.register([
    //   {
    //     name: 'FORKLIFT_SERVICE',
    //     transport: Transport.KAFKA,
    //     options: {
    //       client: {
    //         clientId: 'hero',
    //         brokers: ['localhost:9092'],
    //       },
    //       consumer: {
    //         groupId: 'forklift-consumer',
    //       },
    //     },
    //   },
    // ]),
    CoreModule,
    DatabaseModule,
    UsersModule,
    AuthModule,
    DBMigrationModule,
    AutoLoaderModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
