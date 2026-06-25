import { ApiProperty } from '@nestjs/swagger';

export class TaxRateDto {
  @ApiProperty({ example: 'CDI' })
  nome: string;

  @ApiProperty({ example: 10.65 })
  valor: number;
}
