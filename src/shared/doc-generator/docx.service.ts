import { Injectable } from '@nestjs/common';
import path from 'path';
import * as fs from 'fs';
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

@Injectable()
export class DocxService {
  constructor() {}

  async generate(data): Promise<any> {
    return new Promise<any>(async (resolve: (value?: any) => void, rejects: (reason?: any) => void): Promise<void> => {
      // const content = fs.readFileSync(path.resolve('templates/invoice.docx'), 'binary');
      const content = fs.readFileSync(path.resolve('templates/sj_matang.docx'), 'binary');
      const zip = new PizZip(content);
      const doc = new Docxtemplater(zip, {
        paragraphLoop: true,
        linebreaks: true,
      });
      await doc.renderAsync(data);
      const buffer = doc.toBuffer();

      const newFileType = 'docx';
      const fileName = 'SJM';
      const newFileName = `${fileName ? fileName : 'Untitled'}_${new Date().valueOf()?.toString()}`;

      resolve({ filename: newFileName + '.' + newFileType, buffer });
    });
  }
}
