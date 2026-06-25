import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';

type JwtExpiresInUnit =
  | 'ms'
  | 'millisecond'
  | 'milliseconds'
  | 's'
  | 'sec'
  | 'secs'
  | 'second'
  | 'seconds'
  | 'm'
  | 'min'
  | 'mins'
  | 'minute'
  | 'minutes'
  | 'h'
  | 'hr'
  | 'hrs'
  | 'hour'
  | 'hours'
  | 'd'
  | 'day'
  | 'days'
  | 'w'
  | 'week'
  | 'weeks'
  | 'y'
  | 'yr'
  | 'yrs'
  | 'year'
  | 'years';
type JwtExpiresIn =
  | `${number}`
  | `${number}${JwtExpiresInUnit}`
  | `${number} ${JwtExpiresInUnit}`;

const JWT_EXPIRES_IN_PATTERN =
  /^(?:\d+\.?\d*|\d*\.\d+)(?:\s?(?:ms|millisecond|milliseconds|s|sec|secs|second|seconds|m|min|mins|minute|minutes|h|hr|hrs|hour|hours|d|day|days|w|week|weeks|y|yr|yrs|year|years))?$/;

function getJwtExpiresIn(configService: ConfigService): JwtExpiresIn {
  const rawValue = configService.get<string>('JWT_EXPIRES_IN')?.trim() ?? '1d';
  const normalizedValue = rawValue.toLowerCase().replace(/\s+/g, ' ');

  if (!JWT_EXPIRES_IN_PATTERN.test(normalizedValue)) {
    throw new Error(
      'JWT_EXPIRES_IN must be a numeric string or a duration like 15m, 12h, 1d or 2 days',
    );
  }

  return normalizedValue as JwtExpiresIn;
}

@Module({
  imports: [
    UsersModule,
    PassportModule,
    ConfigModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: getJwtExpiresIn(configService),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
