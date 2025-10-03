import { LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from '@app/app.module';
import coreBootstrap from '@app/core/bootstrap';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const isProduction = process.env.NODE_ENV === 'production';
  const logLevels: LogLevel[] = isProduction ? ['error', 'warn', 'log'] : ['error', 'warn', 'log', 'verbose', 'debug'];
  const app = await NestFactory.create<NestExpressApplication>(AppModule, { logger: logLevels });

  const config = app.get(ConfigService);
  const PORT = config.get('app.port');

  app.useStaticAssets(join(__dirname, '..', 'public'));
  // core bootstrap
  // config, environment, pipe, guards, intereceptors
  coreBootstrap(app);

  await app.listen(PORT, () => {
    console.log(`Listening on ::${PORT}`);
  });
}
bootstrap();
