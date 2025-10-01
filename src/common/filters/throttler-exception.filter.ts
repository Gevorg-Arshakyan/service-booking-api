import { ExceptionFilter, Catch, ArgumentsHost, HttpStatus } from '@nestjs/common';
import { ThrottlerException } from '@nestjs/throttler';
import { RateLimitExceededException } from '../exceptions/business.exception';

@Catch(ThrottlerException)
export class ThrottlerExceptionFilter implements ExceptionFilter {
  catch(exception: ThrottlerException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    
    // Extract retry-after from headers if available
    const retryAfter = response.getHeader('Retry-After');
    
    const rateLimitException = new RateLimitExceededException(
      retryAfter ? parseInt(retryAfter as string) : undefined
    );
    
    const errorResponse = rateLimitException.getResponse();
    
    response.status(HttpStatus.TOO_MANY_REQUESTS).json(errorResponse);
  }
}
