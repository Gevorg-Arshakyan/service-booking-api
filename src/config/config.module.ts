import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';

export const appConfigValidation = {
  validationSchema: Joi.object({
    PORT: Joi.number().default(3000),
    POSTGRES_HOST: Joi.string().required(),
    POSTGRES_PORT: Joi.number().default(5432),
    POSTGRES_USER: Joi.string().required(),
    POSTGRES_PASSWORD: Joi.string().required(),
    POSTGRES_DB: Joi.string().required(),
    JWT_SECRET: Joi.string().min(16).required(),
    JWT_EXPIRES: Joi.string().default('2d'),
  }),
};

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true, ...appConfigValidation })],
})
export class AppConfigModule {}


