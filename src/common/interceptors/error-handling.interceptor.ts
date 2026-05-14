import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  BadGatewayException,
  Logger,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable()
export class ErrorHandlingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(ErrorHandlingInterceptor.name);

  intercept(context: ExecutionContext, next: any): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, headers } = request;

    const startTime = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - startTime;
        this.logger.log(`${method} ${url} - ${duration}ms`);
      }),
      catchError((error) => {
        const duration = Date.now() - startTime;

        // Log the error
        this.logger.error(
          `${method} ${url} - ${duration}ms - ${error.status || 500} ${error.message}`,
          error.stack,
        );

        // Handle specific error types
        if (error.status === 401) {
          return throwError(() => ({
            status: 401,
            message: 'Unauthorized - Token tidak valid atau sudah kadaluarsa',
            code: 'UNAUTHORIZED',
          }));
        }

        if (error.status === 403) {
          return throwError(() => ({
            status: 403,
            message: 'Forbidden - Anda tidak memiliki akses ke resource ini',
            code: 'FORBIDDEN',
          }));
        }

        if (error.status === 404) {
          return throwError(() => ({
            status: 404,
            message: 'Not Found - Resource tidak ditemukan',
            code: 'NOT_FOUND',
          }));
        }

        if (error.status === 422) {
          return throwError(() => ({
            status: 422,
            message: error.message || 'Validation Error - Data yang dikirim tidak valid',
            errors: error.getResponse()?.message,
            code: 'VALIDATION_ERROR',
          }));
        }

        // Default server error
        return throwError(
          () =>
            new BadGatewayException(
              error.message || 'Internal Server Error - Terjadi kesalahan pada server',
            ),
        );
      }),
    );
  }
}
