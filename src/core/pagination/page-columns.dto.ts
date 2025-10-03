import { ApiProperty } from '@nestjs/swagger';
import { IsArray } from 'class-validator';

import { PageMetaDto } from './page-meta.dto';

export class PageColumnsDto<T> {
  @IsArray()
  @ApiProperty({ isArray: true })
  readonly data: T[];

  readonly columns: T[];

  @ApiProperty({ type: () => PageMetaDto })
  readonly meta: PageMetaDto;

  constructor(data: T[], columns: T[], meta: PageMetaDto) {
    this.data = data;
    this.meta = meta;
    this.columns = columns;
  }
}
