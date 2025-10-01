import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload, RefreshTokenPayload } from './jwt-payload';
import { BusinessException, ErrorCode } from '../common/exceptions/business.exception';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private users: Repository<User>,
    private jwt: JwtService,
  ) {}

  async validateUser(email: string, password: string): Promise<User> {
    const user = await this.users.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async login(email: string, password: string): Promise<{ access_token: string; refresh_token: string }> {
    const user = await this.validateUser(email, password);
    
    const accessPayload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
      companyId: user.company.id,
      type: 'access',
    };
    
    const refreshPayload: RefreshTokenPayload = {
      sub: user.id,
      email: user.email,
      type: 'refresh',
    };
    
    const accessToken = this.jwt.sign(accessPayload, { expiresIn: '15m' });
    const refreshToken = this.jwt.sign(refreshPayload, { expiresIn: '7d' });
    
    const refreshTokenHash = await bcrypt.hash(refreshToken, 10);
    await this.users.update(user.id, { refreshTokenHash });
    
    return { 
      access_token: accessToken, 
      refresh_token: refreshToken 
    };
  }

  async refreshToken(refreshToken: string): Promise<{ access_token: string; refresh_token: string }> {
    try {
      const payload = this.jwt.verify(refreshToken) as RefreshTokenPayload;
      
      if (payload.type !== 'refresh') {
        throw new BusinessException('Invalid token type', ErrorCode.REFRESH_TOKEN_INVALID, 401);
      }
      
      const user = await this.users.findOne({ 
        where: { id: payload.sub },
        relations: ['company']
      });
      
      if (!user || !user.refreshTokenHash) {
        throw new BusinessException('User not found or no refresh token', ErrorCode.REFRESH_TOKEN_INVALID, 401);
      }
      
      const isValidRefreshToken = await bcrypt.compare(refreshToken, user.refreshTokenHash);
      if (!isValidRefreshToken) {
        throw new BusinessException('Invalid refresh token', ErrorCode.REFRESH_TOKEN_INVALID, 401);
      }
      
      const accessPayload: JwtPayload = {
        sub: user.id,
        email: user.email,
        role: user.role,
        companyId: user.company.id,
        type: 'access',
      };
      
      const newRefreshPayload: RefreshTokenPayload = {
        sub: user.id,
        email: user.email,
        type: 'refresh',
      };
      
      const newAccessToken = this.jwt.sign(accessPayload, { expiresIn: '15m' });
      const newRefreshToken = this.jwt.sign(newRefreshPayload, { expiresIn: '7d' });
      
      const newRefreshTokenHash = await bcrypt.hash(newRefreshToken, 10);
      await this.users.update(user.id, { refreshTokenHash: newRefreshTokenHash });
      
      return { 
        access_token: newAccessToken, 
        refresh_token: newRefreshToken 
      };
    } catch (error) {
      if (error instanceof BusinessException) {
        throw error;
      }
      throw new BusinessException('Invalid refresh token', ErrorCode.REFRESH_TOKEN_INVALID, 401);
    }
  }

  async logout(userId: string): Promise<void> {
    await this.users.update(userId, { refreshTokenHash: null });
  }
}
