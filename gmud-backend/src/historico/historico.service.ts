async atualizarStatus(id: number, dto: UpdateStatusDto) {
  const solicitacao = await this.prisma.solicitacao.update({
    where: { id },
    data: { status: dto.status },
  });

  await this.prisma.historicoTI.create({
    data: {
      solicitacaoId: id,
      acao: dto.status,
      usuario: dto.usuario,
      status: dto.status,
    }
  });

  return solicitacao;
}
