/* tslint:disable no-var-requires */
/* eslint @typescript-eslint/no-var-requires: "off" */
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

import { BasicAppname, BasicAppnameRelation, User } from '@app/common/entities';

const configuration = require(`./sequelize.config`).default;
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmConfigService } from './typeorm/typeorm-config.service';
import { DataSource, DataSourceOptions } from 'typeorm';
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useClass: TypeOrmConfigService,
      dataSourceFactory: async (options: DataSourceOptions) => {
        return new DataSource(options).initialize();
      },
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        ...configuration(config).sequelize,
        models: [User, BasicAppname, BasicAppnameRelation],
        logging: () => console.log,
        synchronize: false,
        autoLoadModel: true,
        // dialectOptions: { decimalNumbers: true },
        define: {
          timestamps: false,
        },
      }),
    }),
  ],
})
export class DatabaseModule {}
