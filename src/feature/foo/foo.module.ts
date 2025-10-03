import { Module } from '@nestjs/common';
import { FooController } from './foo.controller';
import { FooService } from './foo.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { FooRepository } from './repository/foo.repository';
import { DocGeneratorModule } from '@app/shared/doc-generator/doc-generator.module';

@Module({
  imports: [DocGeneratorModule, SequelizeModule.forFeature([])],
  controllers: [FooController],
  providers: [
    FooService,
    {
      provide: 'IFooRepository',
      useClass: FooRepository,
    },
  ],
  exports: [FooService],
})
export class FooModule {}
