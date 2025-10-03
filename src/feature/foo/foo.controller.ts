import { JwtAuthGuard } from '@app/core/auth/jwt.auth.guard';
import { ResponseMessage } from '@app/core/middleware/ResponseDecorator';
import { PageOptionsDto } from '@app/core/pagination';
import { Body, Controller, Get, Param, Post, Put, Query, Req, Res, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { FooService } from './foo.service';
import { ApiBearerAuth, ApiBody, ApiOkResponse, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { CreateFooDTO } from './dto/create-foo.dto';

@ApiTags('Foo')
@ApiBearerAuth('x-access-token')
@Controller('foo')
export class FooController {
  constructor(private readonly fooService: FooService) {}

  @ApiOkResponse({
    description: 'Data fetched successfully',
  })
  @ApiOperation({ summary: 'List Foo' })
  @ApiQuery({ type: String, example: '2025-04-01', required: false, name: 'tgl_awal' })
  @ApiQuery({ type: String, example: '2025-08-30', required: false, name: 'tgl_akhir' })
  @UseGuards(JwtAuthGuard)
  @Get('')
  @UsePipes(new ValidationPipe({ transform: true }))
  @ResponseMessage('Data fetched successfully. ')
  async getListFoo(@Req() request: any, @Query() query: any, @Query() pageOptionDto: PageOptionsDto) {
    try {
      const create = await this.fooService.coreGetListFoo(query, pageOptionDto);
      return create;
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  @ApiBody({ type: CreateFooDTO })
  @UseGuards(JwtAuthGuard)
  @ApiOkResponse({
    description: 'Data berhasil ditambahkan.',
  })
  @ApiOperation({ summary: 'Tambah Data Foo' })
  @Post('')
  //   @UsePipes(new ValidationPipe({ transform: true }))
  @ResponseMessage('Data berhasil ditambahkan. ')
  async postCreateCatatan(@Req() request: any, @Body() payload: CreateFooDTO) {
    try {
      //   payload.id_karyawan = request.user.id_karyawan;
      //   payload.kd_cabang = request.user.kode_cabang;
      const create = await this.fooService.coreCreateFoo(payload);
      return create;
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  @ApiParam({
    name: 'id',
    description: 'ID Master Foo',
    type: Number,
    example: 1,
    required: true,
  })
  @ApiBody({ type: CreateFooDTO })
  @UseGuards(JwtAuthGuard)
  @ApiOkResponse({
    description: 'Data berhasil diubah.',
  })
  @ApiOperation({ summary: 'Edit Data Foo' })
  @Put(':id')
  //   @UsePipes(new ValidationPipe({ transform: true }))
  @ResponseMessage('Data berhasil Diubah. ')
  async putUpdateCatatan(@Req() request: any, @Param('id') id: number, @Body() payload: CreateFooDTO) {
    try {
      //   payload.id_karyawan = request.user.id_karyawan;
      //   payload.kd_cabang = request.user.kode_cabang;
      const create = await this.fooService.coreUpdateFoo(id, payload);
      return create;
    } catch (e) {
      console.log(e);
      throw e;
    }
  }

  @UseGuards(JwtAuthGuard)
  @ApiOkResponse({
    description: 'Data berhasil diubah.',
  })
  @ApiOperation({ summary: 'Contoh Cetak Foo' })
  @UseGuards(JwtAuthGuard)
  @Get('cetak')
  @UsePipes(new ValidationPipe({ transform: true }))
  @ResponseMessage('Data fetched successfully. ')
  async getCetakData(@Res() res, @Req() request: any, @Query() query: any, @Query() pageOptionDto: PageOptionsDto) {
    try {
      query.created_by = request.user.id;
      const docx = await this.fooService.coreCetakFoo(query);
      res.set({
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename=${docx.filename}`,
        'Content-Length': docx.buffer.length,
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
        Expires: 0,
      });
      res.end(docx.buffer);
    } catch (e) {
      console.log(e);
      throw e;
    }
  }
}
