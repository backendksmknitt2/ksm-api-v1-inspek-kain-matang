import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ArrayMinSize, IsArray, IsEnum, IsNotEmpty, IsOptional, ValidateIf, ValidateNested } from 'class-validator';

export enum JenisTransaksi {
  MASUK = 'MASUK',
  KELUAR = 'KELUAR',
}

export class ItemParam {
  @ApiProperty({ example: 'KND8', type: String })
  @IsNotEmpty({
    message: 'Nama Item harus diisi. ',
  })
  id_item: string;

  @ApiProperty({ example: 1, type: Number })
  @IsNotEmpty({
    message: 'Qty harus diisi. ',
  })
  qty: number;

  @ApiProperty({ example: 1, type: Number })
  @IsNotEmpty({
    message: 'Tujuan harus diisi. ',
  })
  id_tujuan_kendaraan: number;

  @ApiProperty({ example: 'CIPTA JAYA', type: String })
  @IsNotEmpty({
    message: 'Dari / Ke harus diisi. ',
  })
  dari_ke: string;

  @ApiProperty({ example: 'KM-25F24200', type: String })
  @IsNotEmpty({
    message: 'Surat Jalan harus diisi. ',
  })
  surat_jalan: string;

  @ApiProperty({ example: 'Test Keterangan', type: String })
  @IsOptional()
  keterangan: string;
}

export class CreateFooDTO {
  @ApiProperty({ example: 'MASUK', type: String })
  @IsEnum(JenisTransaksi)
  @Transform(({ value }) => ('' + value).toUpperCase())
  @IsNotEmpty({
    message: 'Jenis Transaksi harus diisi. ',
  })
  jenis_transaksi: JenisTransaksi;

  @ApiProperty({ example: 'D-1214-XX', type: String })
  @IsNotEmpty({
    message: 'Nomor polisi harus diisi. ',
  })
  nomor_polisi: string;

  @ApiProperty({ example: 'Didin', type: String })
  @IsNotEmpty({
    message: 'Nama supir harus diisi. ',
  })
  nama_supir: String;

  @ApiProperty({ example: '145455', type: String, required: false })
  @ValidateIf((q) => q.jenis_transaksi === 'MASUK')
  @IsNotEmpty({
    message: 'Kilometer tidak boleh kosong',
  })
  kilometer: string;

  @ApiProperty({ example: '', type: String })
  @IsOptional()
  keterangan: string;

  @ApiProperty({ isArray: true, type: ItemParam })
  @IsArray()
  @IsNotEmpty()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  items: ItemParam[];
}
