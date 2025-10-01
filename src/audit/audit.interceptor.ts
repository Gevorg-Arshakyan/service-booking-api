import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AuditLog } from './audit.entity';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(@InjectRepository(AuditLog) private auditRepo: Repository<AuditLog>) {}
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<any> {
    const req = ctx.switchToHttp().getRequest();
    return next.handle().pipe(
      tap(async (data) => {
        if (req?.method === 'POST') {
          await this.auditRepo.save(this.auditRepo.create({
            actorId: req.user?.sub ?? 'anonymous',
            action: `${req.method} ${req.url}`,
            meta: { body: req.body, result: data },
          }));
        }
      }),
    );
  }
}
