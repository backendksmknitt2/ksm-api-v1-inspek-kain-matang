import { ApiProperty } from '@nestjs/swagger';

import { apiResponse } from '@app/feature/users/constants/api.response.dto';

export class RunMigrationDTO {
  @ApiProperty(apiResponse.apiCreateUserFirstNameProperty)
  version: string;
}
