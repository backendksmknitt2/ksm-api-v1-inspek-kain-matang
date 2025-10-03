import { DbMigrationDbRepository } from '@app/feature/db-migration/repository/db/db-migration.repository';
import { BadRequestException, Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AutoLoaderService implements OnModuleInit {
  constructor(private readonly config: ConfigService, private readonly dbMigrationRepository: DbMigrationDbRepository) {}

  onModuleInit() {
    // this.coreBasicAppNameLoader();
  }

  async coreBasicAppNameLoader() {
    const data = {
      nama: this.config.get('app.name'),
      type: 'full',
      port: this.config.get('app.port'),
      ip_dev: '192.168.40.200',
      ip_prod: '192.168.25.13',
      app_type: 'API',
      active: true,
      github: this.config.get('app.github'),
      developer: this.config.get('app.developer'),
    };
    const BE = await this.dbMigrationRepository.insertBasicAppName(data);
    const FE_NAME = this.config.get('app.fe_name') || null;
    if (!FE_NAME) throw new BadRequestException('ENV FE_NAME tidak ditemukan. ');
    const FE_NAME_ARRAY = FE_NAME.split(',');
    FE_NAME_ARRAY.forEach(async (x) => {
      const FE = await this.dbMigrationRepository.getBasicAppnameById({ nama: x });
      if (!FE) throw new BadRequestException('Basic Appname FE tidak ditemukan di table basic_appname. Harap isi dahulu. ');
      const APP_REL = await this.dbMigrationRepository.getBasicAppRelById({
        basic_appname_id: FE.id,
        basic_appname_parent_id: BE.id,
      });
      if (!APP_REL) {
        const APP_REL2 = await this.dbMigrationRepository.getBasicAppRelById({
          basic_appname_id: BE.id,
          basic_appname_parent_id: FE.id,
        });
        if (!APP_REL2)
          await this.dbMigrationRepository.saveBasicAppnameRel({
            basic_appname_id: FE.id,
            basic_appname_parent_id: BE.id,
          });
      }
    });
  }
}
