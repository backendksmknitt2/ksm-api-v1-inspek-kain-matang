import { Body, Controller, Post } from '@nestjs/common';
import { ApiBody, ApiCreatedResponse, ApiTags } from '@nestjs/swagger';
import { RunMigrationDTO } from './dto/run-migration.dto';
import { apiResponse } from '../users/constants/api.response.dto';
import { DbMigrationService } from './db-migration.service';
import { ResponseMessage } from '@app/core/middleware/ResponseDecorator';

@ApiTags('DB Migration')
@Controller('db')
export class DbMigrationController {
  constructor(private readonly dbMigrationService: DbMigrationService) {}

  @Post('/migration')
  @ResponseMessage('Data fetched succesfully')
  @ApiCreatedResponse({ description: apiResponse.apiUserCreatedResponse })
  @ApiBody({ type: RunMigrationDTO })
  async saveUser(@Body() body: RunMigrationDTO): Promise<any> {
    try {
      const payload: RunMigrationDTO = body;
      const result: any = await this.dbMigrationService.coreRunMigration();
      return result;
    } catch (e) {
      throw e;
    }
  }
}
