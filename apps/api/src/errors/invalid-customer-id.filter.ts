import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
} from '@nestjs/common';
import { RequestValidationError } from '@ts-rest/nest';
import { Response } from 'express';

@Catch(RequestValidationError)
export class InvalidCustomerIdFilter implements ExceptionFilter {
  catch(_exception: RequestValidationError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();

    response.status(HttpStatus.BAD_REQUEST).json({
      code: 'INVALID_CUSTOMER_ID',
      message: 'Customer ID must be a valid UUID',
    });
  }
}
