async criar(dto: CreateSolicitacaoDto) {
  const nova = await this.prisma.solicitacao.create({
    data: {
      solicitante: dto.solicitante,
      origem: dto.origem,
      tipoAgenda: dto.tipoAgenda,
      tiposAgenda: dto.tiposAgenda,
      observacao: dto.observacao,
      anexo: dto.anexo,
      dias: {
        create: dto.dias?.map(d => ({
          data: d.data,
          inicio: d.inicio,
          tipo: d.tipo,
        })) || [],
      }
    },
    include: { dias: true }
  });

  // cria número da solicitação N/ANO
  const numero = `${nova.id}/${new Date().getFullYear()}`;

  return this.prisma.solicitacao.update({
    where: { id: nova.id },
    data: { numeroSolicitacao: numero },
    include: { dias: true }
  });
}
