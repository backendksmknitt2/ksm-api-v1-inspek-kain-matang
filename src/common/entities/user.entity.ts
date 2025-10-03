import { Column, Model, PrimaryKey, Table } from 'sequelize-typescript';

@Table({
  tableName: 'user',
})
export class User extends Model {
  @PrimaryKey
  @Column
  nik: string;

  @Column
  barcode: string;

  @Column
  nama: string;

  @Column
  jabatan: string;

  @Column
  password: string;

  @Column
  status_login: number;

  @Column
  id_karyawan: number;

  @Column
  id_role: number;
}
