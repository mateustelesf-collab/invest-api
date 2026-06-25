import { Controller, Get, Param } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { TaxRateDto } from './dto/tax-rate.dto';
import { MarketService } from './market.service';

@ApiTags('Market')
@Controller('market')
export class MarketController {
  constructor(private readonly marketService: MarketService) {}

  @Get('rates')
  @ApiOperation({ summary: 'Lista taxas externas como CDI e SELIC' })
  @ApiOkResponse({ type: TaxRateDto, isArray: true })
  getRates(): Promise<TaxRateDto[]> {
    return this.marketService.getRates();
  }

  @Get('rates/:sigla')
  @ApiOperation({ summary: 'Consulta uma taxa externa específica' })
  @ApiOkResponse({ type: TaxRateDto })
  getRateBySymbol(@Param('sigla') sigla: string): Promise<TaxRateDto> {
    return this.marketService.getRateBySymbol(sigla);
  }
}
