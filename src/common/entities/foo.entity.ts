import { AutoIncrement, BelongsTo, Column, DataType, ForeignKey, Model, PrimaryKey, Sequelize, Table } from 'sequelize-typescript';

@Table({
  tableName: 'tbl_transaksi',
  paranoid: true,
  timestamps: true,
  deletedAt: 'deleted_at',
  updatedAt: 'updated_at',
  createdAt: 'created_at',
})
export class Foo extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column
  no_transaksi: string;

  @Column
  id_kota_tujuan: number;

  @Column
  id_kota: number;

  @Column
  no_telp: string;

  @Column
  harga: number;

  @Column
  tanggal_charter: Date;

  @Column
  id_customer: number;

  @Column
  alamat: string;

  @Column
  created_at: Date;

  @Column
  deleted_at: Date;

  @Column
  updated_at: Date;

  // @BelongsTo(() => Customer)
  // nama_pic: Customer;
}
