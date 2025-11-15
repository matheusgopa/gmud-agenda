import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { SolicitacoesService } from './solicitacoes.service';
import { CreateSolicitacaoDto } from './dto/create-solicitacao.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@Controller('solicitacoes')
export class SolicitacoesController {
  constructor(private readonly service: SolicitacoesService) {}

  @Get()
  listar(@Query('status') status?: string) {
    return this.service.listar({ status });
  }

  @Get(':id')
  buscarPorId(@Param('id', ParseIntPipe) id: number) {
    return this.service.buscarPorId(id);
  }

  @Post()
  criar(@Body() dto: CreateSolicitacaoDto) {
    return this.service.criar(dto);
  }

  @Post(':id/status')
  atualizarStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStatusDto,
  ) {
    return this.service.atualizarStatus(id, dto);
  }

  // atalhos amigáveis para front
  @Post(':id/aprovar')
  aprovar(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { usuario: string; comentario?: string },
  ) {
    return this.service.atualizarStatus(id, {
      status: 'APROVADA',
      usuario: body.usuario,
      comentario: body.comentario,
    });
  }

  @Post(':id/reprovar')
  reprovar(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { usuario: string; comentario?: string },
  ) {
    return this.service.atualizarStatus(id, {
      status: 'REPROVADA',
      usuario: body.usuario,
      comentario: body.comentario,
    });
  }
}
