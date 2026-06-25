import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { InvestmentCategory } from '../entities/investment.entity';

export class CreateInvestmentDto {
  @ApiProperty({ example: 'Tesouro Selic 2029' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'SELIC29' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  symbol: string;

  @ApiProperty({ enum: InvestmentCategory, example: InvestmentCategory.BOND })
  @IsEnum(InvestmentCategory)
  category: InvestmentCategory;

  @ApiProperty({ example: 10 })
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0.0001)
  quantity: number;

  @ApiProperty({ example: 102.55 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  averagePrice: number;

  @ApiPropertyOptional({ example: 120.5 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  targetPrice?: number;

  @ApiPropertyOptional({ example: 'Aplicação para reserva de oportunidade.' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;
}
