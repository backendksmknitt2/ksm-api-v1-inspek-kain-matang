import { INestApplication, ValidationPipe } from '@nestjs/common';
// import { ConfigService } from '@nestjs/config';
import { Reflector } from '@nestjs/core';
import compression from 'compression';
import cors from 'cors';
import { json, urlencoded } from 'express';
import helmet from 'helmet';

import { shouldCompress } from '@app/core/compression/compression';
import { corsOptions } from '@app/core/cors.config';
import { ErrorHandler, RequestHandler, ResponseHandler } from '@app/core/middleware';
import { setupSwagger } from '@app/swagger';
import { ConfigService } from '@nestjs/config';
/**
 * Core bootstrap module should be loaded here.
 * @param app
 *
 */

export default async function bootstrap(app: INestApplication) {
  // Global Prefix
  // app.setGlobalPrefix('api');

  // middlewares, express specific\
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ limit: '50mb', extended: true }));
  // app.use(
  //   helmet({
  //     contentSecurityPolicy: {
  //       directives: {
  //         defaultSrc: ["'self'"],
  //         frameAncestors: ['*'], // izinkan semua iframe
  //         upgradeInsecureRequests: null,
  //       },
  //     },
  //   })
  // );
  app.use(
    compression({
      filter: shouldCompress,
      //threshold: 1024,
      threshold: 0,
    })
  );
  const config = app.get(ConfigService);

  // CORS configuration

  app.use(cors(corsOptions));

  // Auto-validation
  // We'll start by binding ValidationPipe at the application level, thus ensuring all endpoints are protected from receiving incorrect data.
  app.useGlobalPipes(new ValidationPipe());

  // Bind Interceptors
  // app.useGlobalInterceptors(new RequestHandler(), new ResponseHandler());
  app.useGlobalInterceptors(new RequestHandler(), new ResponseHandler(app.get(Reflector)));

  // Error Handler
  app.useGlobalFilters(new ErrorHandler());

  app.setGlobalPrefix('api/v1');

  const envList = ['dev', 'staging', 'local', 'test'];
  if (envList.includes(config.get('app.env'))) {
    setupSwagger(app);
  }
  app.use(helmet());
}
