import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

export const setupSwagger = (app: INestApplication) => {
  const config = app.get(ConfigService);
  const options = new DocumentBuilder()
    .setTitle(config.get('app.name'))
    .addApiKey(
      {
        type: 'apiKey',
        name: 'x-access-token',
        in: 'header',
        description: 'Masukkan token akses Anda di header ini',
      },
      'x-access-token'
    )
    .build();
  const document = SwaggerModule.createDocument(app, options);

  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      defaultModelRendering: 'model',
      docExpansion: 'none', // 'list', 'full', 'none'
      filter: true,
      tagsSorter: 'alpha',
      persistAuthorization: true,
      authAction: {
        'x-access-token': {
          name: 'x-access-token',
          schema: {
            type: 'apiKey',
            in: 'header',
            name: 'x-access-token',
          },
        },
      },
      displayRequestDuration: true,
      requestInterceptor: (req) => {
        const urlParams = new URLSearchParams(window.location.search);
        const paramToken = urlParams.get('token');
        if (paramToken) {
          req.headers['x-access-token'] = paramToken;
        }
        // else, biarkan dari authorize!
        return req;
      },
    },
    customCssUrl: '/swagger-hide-header.css',
  });
};
