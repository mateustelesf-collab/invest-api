import { HttpService } from '@nestjs/axios';
import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';
import { TaxRateDto } from './dto/tax-rate.dto';

@Injectable()
export class MarketService {
  private readonly baseUrl = 'https://brasilapi.com.br/api/taxas/v1';

  constructor(private readonly httpService: HttpService) {}

  async getRates(): Promise<TaxRateDto[]> {
    try {
      const response = await firstValueFrom(this.httpService.get<TaxRateDto[]>(this.baseUrl));
      return response.data;
    } catch {
      throw new ServiceUnavailableException('Não foi possível consultar as taxas externas.');
    }
  }

  async getRateBySymbol(sigla: string): Promise<TaxRateDto> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<TaxRateDto>(`${this.baseUrl}/${sigla.toLowerCase()}`),
      );
      return response.data;
    } catch {
      throw new ServiceUnavailableException('Não foi possível consultar a taxa informada.');
    }
  }
}
