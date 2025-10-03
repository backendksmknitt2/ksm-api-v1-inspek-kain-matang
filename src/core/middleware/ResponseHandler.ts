import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { map, Observable } from 'rxjs';

@Injectable()
export class ResponseHandler implements NestInterceptor {
  constructor(private reflector: Reflector) {}
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data) => ({
        meta: {
          message: this.reflector.get<string>('response_message', context.getHandler()) || data.message || '',
          success: true,
          code: context.switchToHttp().getResponse().statusCode,
          ...data?.meta,
        },
        data: data?.data ? data.data : data,
        columns: data?.columns ?? [],
      }))
    );
  }
}
