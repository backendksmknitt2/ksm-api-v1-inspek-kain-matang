import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEnum, IsNotEmpty } from 'class-validator';

export enum JenisTransaksi {
  IN = 'IN',
  OUT = 'OUT',
}

export class ListFooDTO {
  @ApiProperty({ example: 'IN', type: String })
  @IsEnum(JenisTransaksi)
  @Transform(({ value }) => ('' + value).toUpperCase())
  @IsNotEmpty({
    message: 'Jenis harus diisi. ',
  })
  jenis: JenisTransaksi;

  @ApiProperty({ example: 'GUDANG', type: String })
  @IsNotEmpty({
    message: 'Tujuan harus diisi. ',
  })
  tujuan: string;

  @ApiProperty({ example: 'Contoh deskripsi', type: String })
  @IsNotEmpty({
    message: 'Deskripsi harus diisi. ',
  })
  deskripsi: string;
}
