import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateUserDto } from '@app/feature/users/dto/create.user.dto';
import { UpdateUserDto } from '@app/feature/users/dto/update.user.dto';
import { UserRepository } from '@app/feature/users/repository/user.repository';
import { ConfigService } from '@nestjs/config';
import { Sequelize } from 'sequelize-typescript';
import { InjectModel } from '@nestjs/sequelize';
import { PageMetaDto, PageOptionsDto } from '@app/core/pagination';
import { ColumnsType } from '@app/common/helper/columns-type';
import { User } from '@app/common/entities';

@Injectable()
export class UserDbRepository implements UserRepository {
  constructor(
    private sequelizeTS: Sequelize,

    @InjectModel(User)
    private readonly userRepository: typeof User // private readonly configService: ConfigService
  ) {
    // super(User, null);
  }

  async findUser(id: string): Promise<any> {
    return Promise.resolve(true);
    // try {
    //   return await this.findOne({ where: { id: id } });
    // } catch (error) {
    //   throw new NotFoundException('User does not exists');
    // }
  }

  async findAllUser(query, pageOptionsDto: any): Promise<any> {
    const result = await this.userRepository.findAndCountAll({
      attributes: ['nik', 'barcode'],
      raw: true,
      offset: pageOptionsDto.skip,
      limit: pageOptionsDto.limit,
    });
    let { columns } = new ColumnsType([User], result.rows, [], 'user');
    const itemCount = result.count;
    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });
    return { result: result.rows, pageMetaDto, columns };
  }

  findUserByEmail(email: string): Promise<any> {
    return Promise.resolve(true);
    // return this.findOneOrFail({
    //   where: {
    //     email: email,
    //   },
    // });
  }

  createUser(payload: CreateUserDto): Promise<any> {
    return Promise.resolve(true);
    // return this.save(payload);
  }
  // updateUser(id: string, payload: UpdateUserDto): Promise<User> {
  //   // let id = parseInt(id);
  //   return this.save({ ...payload, id });
  // }
  async updateUser(id: string, user: UpdateUserDto): Promise<any> {
    return {};
    // const result = await this.findOne({ where: { id: id } });
    // if (result === undefined) {
    //   throw new Error('User not found in database');
    // }
    // return this.update(id, {
    //   ...user,
    // });
  }
  async deleteUser(id: string): Promise<any> {
    return {};
    // const result = await this.findOne({ where: { id: id } });
    // if (result === undefined) {
    //   throw new Error('User not found in database');
    // }
    // await this.delete(id);
  }
}
