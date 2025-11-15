import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { HealthModule } from './health/health.module';
import { SolicitacoesModule } from './solicitacoes/solicitacoes.module';
import { HistoricoModule } from './historico/historico.module';

@Module({
  imports: [
    PrismaModule,
    HealthModule,
    SolicitacoesModule,
    HistoricoModule,   
  ],
})
export class AppModule {}
