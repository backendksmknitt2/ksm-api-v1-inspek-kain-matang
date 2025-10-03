import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DbMigrationDbRepository } from './repository/db/db-migration.repository';

@Injectable()
export class DbMigrationService {
  constructor(
    private readonly dbMigrationRepository: DbMigrationDbRepository,
    private readonly configService: ConfigService
  ) {}

  async coreRunMigration(): Promise<any> {
    return this.dbMigrationRepository.runMigration();
  }
}
