import { Role } from '../shared/role.enum';

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
  companyId: string;
  type: 'access' | 'refresh';
}

export interface RefreshTokenPayload {
  sub: string;
  email: string;
  type: 'refresh';
}


