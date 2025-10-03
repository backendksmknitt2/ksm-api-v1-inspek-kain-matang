import { Controller, Get, Query, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

import { JwtAuthGuard } from '@app/core/auth/jwt.auth.guard';
import { apiResponse } from '@app/feature/users/constants/api.response.dto';
import { User } from '@app/common/entities';
import { UsersService } from './services/users.service';
import { PageOptionsDto } from '@app/core/pagination';
// import { CreateUserDto } from '@app/feature/users/dto/create.user.dto';
// import { UpdateUserDto } from '@app/feature/users/dto/update.user.dto';
// import { User } from '@app/feature/users/entities/user.entity';
// import { UsersService } from '@app/feature/users/services/users.service';

@ApiTags('user_api') // mengelompokkan API dengan rapi sesuai domain fungsional.
@Controller('users')
@ApiBearerAuth('x-access-token') //Jika semua menggunakan Auth Simpan Disini
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // @UseGuards(JwtAuthGuard)
  // @Get()
  // @UsePipes(new ValidationPipe({ transform: true }))
  // @ApiOkResponse({ description: apiResponse.apiUserGetResponse })
  // // @ApiBearerAuth('x-access-token') // Jika hanya sebagian yang menggunakan Auth Simpan Disini
  // @ApiOperation({
  //   summary: 'Daftar User',
  //   description: 'Mengambil list user beserta pagination dan filter.',
  // }) // Memberikan ringkasan dan deskripsi rinci untuk endpoint.
  // async getUsers(@Query() query: any, @Query() pageOptionsDto: PageOptionsDto): Promise<any> {
  //   try {
  //     const users: any = await this.usersService.coreFindAll(query, pageOptionsDto);
  //     return users;
  //   } catch (e) {
  //     throw e;
  //   }
  // }

  // @Post()
  // @ApiCreatedResponse({ description: apiResponse.apiUserCreatedResponse })
  // @ApiBody({ type: CreateUserDto })
  // async saveUser(@Body() body: CreateUserDto): Promise<string> {
  //   try {
  //     const user: CreateUserDto = body;
  //     await this.usersService.save(user);
  //     return 'success';
  //   } catch (e) {
  //     throw e;
  //   }
  // }

  // @UseGuards(JwtAuthGuard)
  // @Get(':id')
  // @ApiOkResponse({ description: apiResponse.apiUserGetById })
  // @ApiBearerAuth('JWT-auth')
  // async getUserById(@Param('id') id: string): Promise<User> {
  //   try {
  //     const userById = await this.usersService.findOne(id);
  //     return userById;
  //   } catch (e) {
  //     throw e;
  //   }
  // }

  // @UseGuards(JwtAuthGuard)
  // @Delete(':id')
  // @ApiOkResponse({ description: apiResponse.apiUserDeletedResponse })
  // @ApiBearerAuth('JWT-auth')
  // async deleteUser(@Param('id') id: string): Promise<string> {
  //   try {
  //     await this.usersService.remove(id);
  //     return 'Deletion Successfull';
  //   } catch (e) {
  //     throw e;
  //   }
  // }

  // @UseGuards(JwtAuthGuard)
  // @Patch(':id')
  // @ApiOkResponse({ description: apiResponse.apiUserUpdatedResponse })
  // @ApiBody({ type: UpdateUserDto })
  // @ApiBearerAuth('JWT-auth')
  // async updateUserById(@Body() body: UpdateUserDto, @Param('id') id: string): Promise<string> {
  //   try {
  //     const updateUser: UpdateUserDto = body;
  //     await this.usersService.update(id, updateUser);
  //     return 'Updation Successfull';
  //   } catch (e) {
  //     throw e;
  //   }
  // }
}
