import { User } from '@app/common/entities';
import { Injectable } from '@nestjs/common';
import { UserDbRepository } from '../repository/db/user.repository';
import { PageColumnsDto } from '@app/core/pagination/page-columns.dto';

@Injectable()
export class UsersService {
  constructor(
    // @InjectRepository(UserDbRepository)
    private readonly usersRepository: UserDbRepository
  ) {}

  async coreFindAll(query, options): Promise<any> {
    const { result, pageMetaDto, columns } = await this.usersRepository.findAllUser(query, options);
    return new PageColumnsDto(result, columns, pageMetaDto);
  }
  // findOne(id: string): Promise<User> {
  //   return this.usersRepository.findUser(id);
  // }
  // findEmail(email: string): Promise<User> {
  //   return this.usersRepository.findUserByEmail(email);
  // }
  // async save(user: CreateUserDto): Promise<void> {
  //   // const password = await hashPassword(user.password);
  //   const password = 'test';
  //   await this.usersRepository.createUser({ ...user, password });
  // }
  // async update(id: string, user: UpdateUserDto): Promise<void> {
  //   await this.usersRepository.updateUser(id, user);
  // }
  // async remove(id: string): Promise<void> {
  //   await this.usersRepository.deleteUser(id);
  // }
}
