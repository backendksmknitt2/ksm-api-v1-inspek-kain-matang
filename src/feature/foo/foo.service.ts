import { Inject, Injectable } from '@nestjs/common';
import { IFooRepository } from './repository/db/foo.repository';
import { DocxService } from '@app/shared/doc-generator/docx.service';

@Injectable()
export class FooService {
  constructor(private readonly docxService: DocxService, @Inject('IFooRepository') private readonly fooRepository: IFooRepository) {}

  async coreGetListFoo(query: any, options: any): Promise<any> {
    return this.fooRepository.getAll(1);
  }

  async coreCreateFoo(payload: any): Promise<any> {
    return Promise.resolve(true);
  }

  async coreUpdateFoo(id: number, payload: any): Promise<any> {
    return Promise.resolve(true);
  }

  async coreCetakFoo(query: any): Promise<any> {
    const data = {
      sj_matang: 'SJM-1234',
      no_po: '',
      no_pol: '',
      sj_greige: '',
      tanggal: '',
      tujuan: '',
      items: [
        {
          no: 1,
          no_roll: '123',
          no_mesin: 'MERAH',
          total_roll: 5,
          berat: 100,
          setting: '123124',
        },
      ],
    };

    const buffer = await this.docxService.generate(data);
    return buffer;
  }
}
