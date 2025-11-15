import { Controller, Get, ParseIntPipe, Query } from '@nestjs/common';
import { HistoricoService } from './historico.service';

@Controller('historico')
export class HistoricoController {
  constructor(private readonly service: HistoricoService) {}

  @Get()
  listar(@Query('solicitacaoId') solicitacaoId?: string) {
    const id = solicitacaoId ? parseInt(solicitacaoId, 10) : undefined;
    return this.service.listar(id);
  }
}
