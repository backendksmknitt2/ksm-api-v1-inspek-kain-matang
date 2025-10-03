import { BadRequestException, Injectable } from '@nestjs/common';
import { IFooRepository } from './db/foo.repository';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class FooRepository implements IFooRepository {
  constructor(private readonly sequelizeTS: Sequelize) {}

  async getAll(id: number): Promise<any> {
    try {
    } catch (error) {
      console.log(`error update transfer-stok`, error);
      throw new BadRequestException('Terjadi kesalahan Ambil Data.');
    }
  }
}
