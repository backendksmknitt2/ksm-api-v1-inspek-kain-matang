import { AutoIncrement, Column, Model, PrimaryKey, Table } from 'sequelize-typescript';

@Table({
  tableName: 'basic_appname',
})
export class BasicAppname extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column
  nama: string;

  @Column
  type: string;

  @Column
  port: number;

  @Column
  ip_dev: string;

  @Column
  ip_prod: string;

  @Column
  ip_prod_slave: string;

  @Column
  app_type: string;

  @Column
  active: number;

  @Column
  git: number;

  @Column
  developer: number;

  @Column
  id_karyawan: number;
}
