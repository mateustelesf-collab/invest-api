import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';

describe('AuthService', () => {
  let service: AuthService;

  const usersServiceMock = {
    create: jest.fn(),
    findByEmail: jest.fn(),
    toResponse: jest.fn(),
  };

  const jwtServiceMock = {
    signAsync: jest.fn(),
  };

  const configServiceMock = {
    get: jest.fn().mockReturnValue('10'),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersServiceMock },
        { provide: JwtService, useValue: jwtServiceMock },
        { provide: ConfigService, useValue: configServiceMock },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  it('should register a user and return a token', async () => {
    const user = {
      id: 'user-1',
      name: 'Mateus',
      email: 'mateus@email.com',
      passwordHash: 'stored-hash',
      role: 'user',
      createdAt: new Date(),
    };

    usersServiceMock.create.mockResolvedValue(user);
    usersServiceMock.toResponse.mockReturnValue({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    });
    jwtServiceMock.signAsync.mockResolvedValue('jwt-token');

    const result = await service.register({
      name: 'Mateus',
      email: 'mateus@email.com',
      password: 'Senha@123',
    });

    const createPayload = usersServiceMock.create.mock.calls[0][0];

    expect(usersServiceMock.create).toHaveBeenCalled();
    expect(createPayload.passwordHash).not.toBe('Senha@123');
    expect(await bcrypt.compare('Senha@123', createPayload.passwordHash)).toBe(true);
    expect(result.accessToken).toBe('jwt-token');
    expect(result.user.email).toBe('mateus@email.com');
  });

  it('should login with valid credentials', async () => {
    const passwordHash = await bcrypt.hash('Senha@123', 10);
    const user = {
      id: 'user-1',
      name: 'Mateus',
      email: 'mateus@email.com',
      passwordHash,
      role: 'user',
      createdAt: new Date(),
    };

    usersServiceMock.findByEmail.mockResolvedValue(user);
    usersServiceMock.toResponse.mockReturnValue({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    });
    jwtServiceMock.signAsync.mockResolvedValue('jwt-token');

    const result = await service.login({
      email: 'mateus@email.com',
      password: 'Senha@123',
    });

    expect(result.accessToken).toBe('jwt-token');
    expect(result.user.name).toBe('Mateus');
  });
});
