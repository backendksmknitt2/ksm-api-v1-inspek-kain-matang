import { Module } from '@nestjs/common';
import { UsersService } from '@app/feature/users/services/users.service';
import { UsersController } from '@app/feature/users/users.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { User } from '@app/common/entities';
import { UserDbRepository } from './repository/db/user.repository';

@Module({
  // imports: [TypeOrmModule.forFeature([UserDbRepository])],
  imports: [SequelizeModule.forFeature([User])],
  controllers: [UsersController],
  exports: [UsersService, UserDbRepository],
  providers: [UsersService, UserDbRepository],
})
export class UsersModule {}
