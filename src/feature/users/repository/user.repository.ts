import { User } from '@app/common/entities';
// import { CreateUserDto } from '@app/feature/users/dto/create.user.dto';
// import { UpdateUserDto } from '@app/feature/users/dto/update.user.dto';

export interface UserRepository {
  // findUser(id: string): Promise<User>;
  findAllUser(query: any, options: any): Promise<User[]>;
  // findUserByEmail(email: string): Promise<User>;
  // createUser(payload: CreateUserDto): Promise<User>;
  // updateUser(id: string, user: UpdateUserDto): Promise<any>;
  // deleteUser(id: string): Promise<void>;
}
