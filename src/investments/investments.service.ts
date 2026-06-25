import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { InvestmentResponseDto } from './dto/investment-response.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';
import { Investment } from './entities/investment.entity';

@Injectable()
export class InvestmentsService {
  constructor(
    @InjectRepository(Investment)
    private readonly investmentsRepository: Repository<Investment>,
  ) {}

  async create(userId: string, payload: CreateInvestmentDto): Promise<InvestmentResponseDto> {
    const investment = this.investmentsRepository.create({
      ...payload,
      userId,
      symbol: payload.symbol.toUpperCase(),
      quantity: payload.quantity.toString(),
      averagePrice: payload.averagePrice.toFixed(2),
      targetPrice:
        payload.targetPrice !== undefined ? payload.targetPrice.toFixed(2) : null,
    });

    const savedInvestment = await this.investmentsRepository.save(investment);
    return this.toResponse(savedInvestment);
  }

  async findAllByUser(userId: string): Promise<InvestmentResponseDto[]> {
    const investments = await this.investmentsRepository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });

    return investments.map((investment) => this.toResponse(investment));
  }

  async findOneByUser(userId: string, investmentId: string): Promise<InvestmentResponseDto> {
    const investment = await this.findEntityById(investmentId);
    this.assertOwnership(userId, investment.userId);
    return this.toResponse(investment);
  }

  async update(
    userId: string,
    investmentId: string,
    payload: UpdateInvestmentDto,
  ): Promise<InvestmentResponseDto> {
    const investment = await this.findEntityById(investmentId);
    this.assertOwnership(userId, investment.userId);

    if (payload.name !== undefined) investment.name = payload.name;
    if (payload.symbol !== undefined) investment.symbol = payload.symbol.toUpperCase();
    if (payload.category !== undefined) investment.category = payload.category;
    if (payload.quantity !== undefined) investment.quantity = payload.quantity.toString();
    if (payload.averagePrice !== undefined) {
      investment.averagePrice = payload.averagePrice.toFixed(2);
    }
    if (payload.targetPrice !== undefined) {
      investment.targetPrice = payload.targetPrice?.toFixed(2) ?? null;
    }
    if (payload.notes !== undefined) investment.notes = payload.notes;

    const updatedInvestment = await this.investmentsRepository.save(investment);
    return this.toResponse(updatedInvestment);
  }

  async remove(userId: string, investmentId: string): Promise<void> {
    const investment = await this.findEntityById(investmentId);
    this.assertOwnership(userId, investment.userId);
    await this.investmentsRepository.remove(investment);
  }

  private async findEntityById(investmentId: string): Promise<Investment> {
    const investment = await this.investmentsRepository.findOne({ where: { id: investmentId } });

    if (!investment) {
      throw new NotFoundException('Investimento não encontrado.');
    }

    return investment;
  }

  private assertOwnership(authenticatedUserId: string, resourceUserId: string) {
    if (authenticatedUserId !== resourceUserId) {
      throw new ForbiddenException('Você não pode acessar esse investimento.');
    }
  }

  toResponse(investment: Investment): InvestmentResponseDto {
    const quantity = Number(investment.quantity);
    const averagePrice = Number(investment.averagePrice);
    const targetPrice =
      investment.targetPrice !== null && investment.targetPrice !== undefined
        ? Number(investment.targetPrice)
        : null;

    return {
      id: investment.id,
      userId: investment.userId,
      name: investment.name,
      symbol: investment.symbol,
      category: investment.category,
      quantity,
      averagePrice,
      targetPrice,
      notes: investment.notes ?? null,
      investedAmount: Number((quantity * averagePrice).toFixed(2)),
      createdAt: investment.createdAt,
      updatedAt: investment.updatedAt,
    };
  }
}
