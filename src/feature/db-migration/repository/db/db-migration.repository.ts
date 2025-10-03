import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Sequelize } from 'sequelize-typescript';

import { DBMirationRepository } from '../db-migration.repository';
import { DataSource } from 'typeorm';
import { readFileSync } from 'fs';
import path from 'path';
import { BasicAppname, BasicAppnameRelation } from '@app/common/entities';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class DbMigrationDbRepository implements DBMirationRepository {
  constructor(
    private sequelizeTS: Sequelize,
    private dataSource: DataSource,
    private configService: ConfigService,
    @InjectModel(BasicAppname)
    private readonly basicAppnameRepository: typeof BasicAppname,
    @InjectModel(BasicAppnameRelation)
    private readonly basicAppnameRelRepository: typeof BasicAppnameRelation
  ) {}

  async runMigration(): Promise<any> {
    const dbName = this.configService.get('db.database');
    try {
      // create table transfer stok
      // const cek1 = await this.dataSource.manager.query('SHOW TABLES LIKE "tbl_keluar_masuk_kendaraan" ');
      // if (cek1.length < 1) {
      //   const create = await this.dataSource.manager.query(
      //     'CREATE TABLE `tbl_keluar_masuk_kendaraan`( `id` int NOT NULL AUTO_INCREMENT, `jenis_transaksi` enum("MASUK","KELUAR") NULL, `nomor_polisi` varchar(100) NULL, `nama_supir` varchar(100) NULL, `kilometer` int(11) NULL, `surat_jalan` varchar(100) NULL, `keterangan` varchar(255) NULL, PRIMARY KEY (`id`), INDEX `idx_jenis_transaksi`(`jenis_transaksi`), INDEX `idx_no_pol`(`nomor_polisi`))'
      //   );

      //   // example of readSQLFile migration
      //   // await this.readSQLFile(['b_manajemen_proyek_task_initital_point']);

      //   console.log('Success Create Table tbl_keluar_masuk_kendaraan', create);
      // }

      // const cek2 = await this.dataSource.manager.query('SHOW TABLES LIKE "tbl_keluar_masuk_kendaraan_detail" ');
      // if (cek2.length < 1) {
      //   const create = await this.dataSource.manager.query(
      //     'CREATE TABLE `tbl_keluar_masuk_kendaraan_detail`( `id` int NOT NULL AUTO_INCREMENT, `id_keluar_masuk_kendaraan` int(11) NULL, `id_item` varchar(100) NULL, `qty` int NULL, `id_tujuan_kendaraan` int(11) NULL, `dari_ke` varchar(100) NULL, `keterangan` varchar(255) NULL, PRIMARY KEY (`id`), INDEX `idx_keluar`(`id_keluar_masuk_kendaraan`), INDEX `idx_item`(`id_item`), INDEX `idx_tujuan`(`id_tujuan_kendaraan`))'
      //   );

      //   console.log('Success Create Table tbl_keluar_masuk_kendaraan_detail', create);
      // }

      // const cek3 = await this.dataSource.manager.query('SHOW TABLES LIKE "tbl_tujuan_kendaraan" ');
      // if (cek2.length < 1) {
      //   const create = await this.dataSource.manager.query(
      //     'CREATE TABLE `tbl_tujuan_kendaraan`( `id` int NOT NULL AUTO_INCREMENT, `tujuan` varchar(255) NULL, `deskripsi` varchar(255) NULL, `jenis` enum("IN","OUT") NULL, PRIMARY KEY (`id`))'
      //   );

      //   console.log('Success Create Table tbl_tujuan_kendaraan', create);
      // }
      // await this.migrationAlter(
      //   'ALTER TABLE `tbl_transfer_stok` MODIFY COLUMN `status` tinyint(3) NULL DEFAULT NULL COMMENT "0 belum di save; 1 baru (sudah disave); 2 sudah dikeluarkan semua; 3 sudah dicetak; 4 dibatalkan; 5 sudah diterima" AFTER `keterangan`',
      //   'status',
      //   'tbl_transfer_stok',
      //   dbName,
      //   'modify'
      // );
      //   await this.migrationAlter(
      //     'ALTER TABLE `tbl_transfer_stok` ADD COLUMN `batal_penerimaan` int(1) DEFAULT 0 COMMENT "0 default; 1 perlu scan untuk batal; 2 sudah semua discan penerimaan" AFTER `status`',
      //     'batal_penerimaan',
      //     'plc_master',
      //     dbName,
      //     'add'
      //   );

      return true;
    } catch (error) {
      console.log(`error update transfer-stok`, error);
      throw new BadRequestException('Terjadi kesalahan Transfer Stok');
    }
  }

  private async migrationAlter(query, column, table, dbname, action: 'modify' | 'add'): Promise<any> {
    try {
      const cek = await this.dataSource.manager.query(
        `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA= '${dbname}' AND TABLE_NAME= '${table}' AND COLUMN_NAME= '${column}'`
      );
      if (action === 'modify') {
        if (cek.length > 0) {
          const cek1 = await this.dataSource.manager.query(query);
          return cek1;
        }
      }
      if (action === 'add') {
        if (cek.length < 1) {
          const cek1 = await this.dataSource.manager.query(query);
          return cek1;
        }
      }
    } catch (error) {
      console.log(`error update transfer-stok`, error);
      throw new BadRequestException('Terjadi kesalahan Transfer Stok');
    }
  }

  private async readSQLFile(filenameArray) {
    for (let i = 0; i < filenameArray.length; i++) {
      const FILE_NAME = filenameArray[i];
      const sql = readFileSync(path.resolve(__dirname, `../../../../../migration/${FILE_NAME}`))
        .toString()
        .replace(/\r?\n|\r/g, '')
        .split(';')
        .filter((query) => query?.length);
      this.executeRawSQL(sql);
    }
  }

  private async executeRawSQL(queries): Promise<any> {
    queries.forEach(async (query) => {
      try {
        await this.dataSource.manager.query(query);
        console.log('Inserting Data Successfully');
      } catch (error) {
        console.log('error', error);
      }
    });
  }

  async insertBasicAppName(data): Promise<any> {
    try {
      const is_exist = await this.basicAppnameRepository.findOne({ where: { nama: data.nama }, raw: true });
      if (is_exist) await this.basicAppnameRepository.update(data, { where: { nama: data.nama } });
      else await this.basicAppnameRepository.create(data);
      return this.basicAppnameRepository.findOne({ where: { nama: data.nama }, raw: true });
    } catch (error) {
      console.log('error', error);
    }
  }

  async getBasicAppnameById(query): Promise<any> {
    try {
      return this.basicAppnameRepository.findOne({ where: query, raw: true });
    } catch (error) {
      console.log('error', error);
    }
  }

  async getBasicAppRelById(query): Promise<any> {
    try {
      return this.basicAppnameRelRepository.findOne({ where: query, raw: true });
    } catch (error) {
      console.log('error', error);
    }
  }

  async saveBasicAppnameRel(payload): Promise<any> {
    try {
      return this.basicAppnameRelRepository.create(payload);
    } catch (error) {
      console.log('error', error);
    }
  }
}
