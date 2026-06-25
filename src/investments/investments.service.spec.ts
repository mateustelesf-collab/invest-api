import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { InvestmentsService } from './investments.service';
import { Investment, InvestmentCategory } from './entities/investment.entity';

describe('InvestmentsService', () => {
  let service: InvestmentsService;

  const repositoryMock = {
    create: jest.fn(),
    save: jest.fn(),
    find: jest.fn(),
    findOne: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvestmentsService,
        {
          provide: getRepositoryToken(Investment),
          useValue: repositoryMock,
        },
      ],
    }).compile();

    service = module.get<InvestmentsService>(InvestmentsService);
  });

  it('should create a new investment for a user', async () => {
    const createdEntity = {
      id: 'investment-1',
      userId: 'user-1',
      name: 'Tesouro Selic',
      symbol: 'SELIC29',
      category: InvestmentCategory.BOND,
      quantity: '2.0000',
      averagePrice: '102.55',
      targetPrice: '120.00',
      notes: 'Longo prazo',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    repositoryMock.create.mockReturnValue(createdEntity);
    repositoryMock.save.mockResolvedValue(createdEntity);

    const result = await service.create('user-1', {
      name: 'Tesouro Selic',
      symbol: 'selic29',
      category: InvestmentCategory.BOND,
      quantity: 2,
      averagePrice: 102.55,
      targetPrice: 120,
      notes: 'Longo prazo',
    });

    expect(repositoryMock.create).toHaveBeenCalled();
    expect(result.symbol).toBe('SELIC29');
    expect(result.investedAmount).toBe(205.1);
  });

  it('should return the investments of a user', async () => {
    repositoryMock.find.mockResolvedValue([
      {
        id: 'investment-1',
        userId: 'user-1',
        name: 'Bitcoin',
        symbol: 'BTC',
        category: InvestmentCategory.CRYPTO,
        quantity: '0.1000',
        averagePrice: '350000.00',
        targetPrice: null,
        notes: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);

    const result = await service.findAllByUser('user-1');

    expect(repositoryMock.find).toHaveBeenCalledWith({
      where: { userId: 'user-1' },
      order: { createdAt: 'DESC' },
    });
    expect(result).toHaveLength(1);
    expect(result[0].investedAmount).toBe(35000);
  });
});
