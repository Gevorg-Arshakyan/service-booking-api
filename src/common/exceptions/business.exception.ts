import { HttpException, HttpStatus } from '@nestjs/common';

export enum ErrorCode {
  // Authentication errors
  INVALID_CREDENTIALS = 'AUTH_001',
  TOKEN_EXPIRED = 'AUTH_002',
  TOKEN_INVALID = 'AUTH_003',
  REFRESH_TOKEN_INVALID = 'AUTH_004',
  
  // Authorization errors
  INSUFFICIENT_PERMISSIONS = 'AUTHZ_001',
  CROSS_COMPANY_ACCESS = 'AUTHZ_002',
  
  // Business logic errors
  BOOKING_RULES_VIOLATION = 'BIZ_001',
  TIMESLOT_ALREADY_BOOKED = 'BIZ_002',
  SERVICE_NOT_FOUND = 'BIZ_003',
  COMPANY_NOT_FOUND = 'BIZ_004',
  USER_NOT_FOUND = 'BIZ_005',
  
  // Validation errors
  INVALID_DATE_RANGE = 'VAL_001',
  INVALID_BOOKING_DURATION = 'VAL_002',
  
  // System errors
  INTERNAL_SERVER_ERROR = 'SYS_001',
  DATABASE_ERROR = 'SYS_002',
  EXTERNAL_SERVICE_ERROR = 'SYS_003',
  
  // Rate limiting errors
  RATE_LIMIT_EXCEEDED = 'RATE_001',
}

export class BusinessException extends HttpException {
  constructor(
    message: string,
    errorCode: ErrorCode,
    statusCode: HttpStatus = HttpStatus.BAD_REQUEST,
  ) {
    super(
      {
        message,
        errorCode,
        timestamp: new Date().toISOString(),
      },
      statusCode,
    );
  }
}

export class BookingRulesViolationException extends BusinessException {
  constructor(rule: string) {
    super(
      `Booking rules violation: ${rule}`,
      ErrorCode.BOOKING_RULES_VIOLATION,
      HttpStatus.BAD_REQUEST,
    );
  }
}

export class TimeslotAlreadyBookedException extends BusinessException {
  constructor() {
    super(
      'Timeslot is already booked',
      ErrorCode.TIMESLOT_ALREADY_BOOKED,
      HttpStatus.CONFLICT,
    );
  }
}

export class CrossCompanyAccessException extends BusinessException {
  constructor() {
    super(
      'Cross-company access not allowed',
      ErrorCode.CROSS_COMPANY_ACCESS,
      HttpStatus.FORBIDDEN,
    );
  }
}

export class RateLimitExceededException extends BusinessException {
  constructor(retryAfter?: number) {
    const message = retryAfter 
      ? `Rate limit exceeded. Try again in ${retryAfter} seconds.`
      : 'Rate limit exceeded. Please try again later.';
    super(
      message,
      ErrorCode.RATE_LIMIT_EXCEEDED,
      HttpStatus.TOO_MANY_REQUESTS,
    );
  }
}
