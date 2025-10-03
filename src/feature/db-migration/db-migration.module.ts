import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { DbMigrationDbRepository } from './repository/db/db-migration.repository';
import { DbMigrationController } from './db-migration.controller';
import { DbMigrationService } from './db-migration.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BasicAppname, BasicAppnameRelation } from '@app/common/entities';

@Module({
  imports: [SequelizeModule.forFeature([BasicAppname, BasicAppnameRelation]), TypeOrmModule.forFeature([])],
  controllers: [DbMigrationController],
  exports: [DbMigrationService, DbMigrationDbRepository],
  providers: [DbMigrationService, DbMigrationDbRepository],
})
export class DBMigrationModule {}
