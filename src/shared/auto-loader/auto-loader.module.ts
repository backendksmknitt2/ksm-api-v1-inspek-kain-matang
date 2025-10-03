import { Module } from '@nestjs/common';
import { AutoLoaderService } from './auto-loader.service';
import { DbMigrationDbRepository } from '@app/feature/db-migration/repository/db/db-migration.repository';
import { DBMigrationModule } from '@app/feature/db-migration/db-migration.module';

@Module({
  providers: [AutoLoaderService],
  imports: [DBMigrationModule],
  exports: [AutoLoaderService],
})
export class AutoLoaderModule {}
