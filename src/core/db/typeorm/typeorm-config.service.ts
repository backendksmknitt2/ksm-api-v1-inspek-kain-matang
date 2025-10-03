import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions, TypeOrmOptionsFactory } from '@nestjs/typeorm';
import { DBConfigType } from './db-config.type';
import { TypeTransferStokIsi } from '@app/common/entities/typeorm/type-transfer-stok-isi.entity';

@Injectable()
export class TypeOrmConfigService implements TypeOrmOptionsFactory {
  constructor(private configService: ConfigService<DBConfigType>) {}

  createTypeOrmOptions(): TypeOrmModuleOptions {
    return {
      type: this.configService.get('typeorm_db.type', { infer: true }),
      // url: this.configService.get('typeorm_db.url', { infer: true }),
      host: this.configService.get('typeorm_db.host', { infer: true }),
      port: this.configService.get('typeorm_db.port', { infer: true }),
      username: this.configService.get('typeorm_db.username', { infer: true }),
      password: this.configService.get('typeorm_db.password', { infer: true }),
      database: this.configService.get('typeorm_db.name', { infer: true }),
      synchronize: false,
      dropSchema: false,
      keepConnectionAlive: true,
      logging: true,
      entities: [],
      // entities: [__dirname + '/../../../common/entities/typeorm/*.entity{.ts,.js}'],
      migrations: [__dirname + '/migrations/**/*{.ts,.js}'],
      autoLoadEntities: true,
      cli: {
        entitiesDir: 'src/common/entities',
        migrationsDir: 'src/database/migrations',
        subscribersDir: 'subscriber',
      },
      //   extra: {
      // based on https://node-postgres.com/apis/pool
      // max connection pool size
      // max: this.configService.get('database.maxConnections', { infer: true }),
      // ssl: this.configService.get('database.sslEnabled', { infer: true })
      //   ? {
      //       rejectUnauthorized: this.configService.get('database.rejectUnauthorized', { infer: true }),
      //       ca: this.configService.get('database.ca', { infer: true }) ?? undefined,
      //       key: this.configService.get('database.key', { infer: true }) ?? undefined,
      //       cert: this.configService.get('database.cert', { infer: true }) ?? undefined,
      //     }
      //   : undefined,
      //   },
    } as TypeOrmModuleOptions;
  }
}
