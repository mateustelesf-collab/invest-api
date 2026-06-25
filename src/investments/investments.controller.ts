import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { CreateInvestmentDto } from './dto/create-investment.dto';
import { InvestmentResponseDto } from './dto/investment-response.dto';
import { UpdateInvestmentDto } from './dto/update-investment.dto';
import { InvestmentsService } from './investments.service';

@ApiTags('Investments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('investments')
export class InvestmentsController {
  constructor(private readonly investmentsService: InvestmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Cria um investimento para o usuário autenticado' })
  @ApiCreatedResponse({ type: InvestmentResponseDto })
  create(
    @CurrentUser('sub') userId: string,
    @Body() payload: CreateInvestmentDto,
  ): Promise<InvestmentResponseDto> {
    return this.investmentsService.create(userId, payload);
  }

  @Get()
  @ApiOperation({ summary: 'Lista os investimentos do usuário autenticado' })
  @ApiOkResponse({ type: InvestmentResponseDto, isArray: true })
  findAll(@CurrentUser('sub') userId: string): Promise<InvestmentResponseDto[]> {
    return this.investmentsService.findAllByUser(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retorna um investimento específico do usuário autenticado' })
  @ApiOkResponse({ type: InvestmentResponseDto })
  findOne(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
  ): Promise<InvestmentResponseDto> {
    return this.investmentsService.findOneByUser(userId, id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza um investimento do usuário autenticado' })
  @ApiOkResponse({ type: InvestmentResponseDto })
  update(
    @CurrentUser('sub') userId: string,
    @Param('id') id: string,
    @Body() payload: UpdateInvestmentDto,
  ): Promise<InvestmentResponseDto> {
    return this.investmentsService.update(userId, id, payload);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Remove um investimento do usuário autenticado' })
  @ApiNoContentResponse()
  async remove(@CurrentUser('sub') userId: string, @Param('id') id: string): Promise<void> {
    await this.investmentsService.remove(userId, id);
  }
}
