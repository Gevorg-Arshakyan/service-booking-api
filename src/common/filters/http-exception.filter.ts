import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from '@nestjs/common';
import { BusinessException, ErrorCode } from '../exceptions/business.exception';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    
    let response: any;
    
    if (exception instanceof BusinessException) {
      response = exception.getResponse();
    } else if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();
      response = {
        statusCode: status,
        error: status >= 500 ? 'Server Error' : 'Client Error',
        message: typeof exceptionResponse === 'string' ? exceptionResponse : exceptionResponse['message'],
        errorCode: ErrorCode.INTERNAL_SERVER_ERROR,
        timestamp: new Date().toISOString(),
      };
    } else {
      response = {
        statusCode: 500,
        error: 'Internal Server Error',
        message: 'An unexpected error occurred',
        errorCode: ErrorCode.INTERNAL_SERVER_ERROR,
        timestamp: new Date().toISOString(),
      };
    }

    res.status(status).json(response);
  }
}
