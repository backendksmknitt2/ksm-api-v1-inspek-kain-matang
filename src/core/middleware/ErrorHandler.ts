import { ExceptionFilter, Catch, ArgumentsHost, HttpException, Logger, HttpStatus } from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class ErrorHandler implements ExceptionFilter {
  private readonly logger: Logger;
  constructor() {
    this.logger = new Logger('EXCEPTION');
  }

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    let statusCode: number, message: any;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      if (exception.getResponse) {
        const error_string: any = exception.getResponse();
        message = Array.isArray(error_string.message) ? error_string.message[0] : error_string.message;
      } else {
        message = exception.message;
      }
    } else {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
      message = 'Internal server error';
    }
    this.logger.error({ statusCode, message });
    // if (statusCode === 400) console.log('response', exception);
    response.status(statusCode).json({
      meta: { code: statusCode, success: false, message },
    });
  }
}
