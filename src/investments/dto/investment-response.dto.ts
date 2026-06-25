import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { InvestmentCategory } from '../entities/investment.entity';

export class InvestmentResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  userId: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  symbol: string;

  @ApiProperty({ enum: InvestmentCategory })
  category: InvestmentCategory;

  @ApiProperty({ example: 10 })
  quantity: number;

  @ApiProperty({ example: 102.55 })
  averagePrice: number;

  @ApiPropertyOptional({ example: 120.5 })
  targetPrice?: number | null;

  @ApiPropertyOptional()
  notes?: string | null;

  @ApiProperty({ example: 1025.5 })
  investedAmount: number;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
