/*
  Warnings:

  - You are about to drop the column `dataDesejada` on the `Solicitacao` table. All the data in the column will be lost.
  - You are about to drop the column `descricao` on the `Solicitacao` table. All the data in the column will be lost.
  - You are about to drop the column `prioridade` on the `Solicitacao` table. All the data in the column will be lost.
  - You are about to drop the column `sistema` on the `Solicitacao` table. All the data in the column will be lost.
  - You are about to drop the column `titulo` on the `Solicitacao` table. All the data in the column will be lost.
  - You are about to drop the `Historico` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `origem` to the `Solicitacao` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoAgenda` to the `Solicitacao` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Historico" DROP CONSTRAINT "Historico_solicitacaoId_fkey";

-- AlterTable
ALTER TABLE "Solicitacao" DROP COLUMN "dataDesejada",
DROP COLUMN "descricao",
DROP COLUMN "prioridade",
DROP COLUMN "sistema",
DROP COLUMN "titulo",
ADD COLUMN     "anexo" TEXT,
ADD COLUMN     "dataEnvio" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "numeroSolicitacao" TEXT,
ADD COLUMN     "observacao" TEXT,
ADD COLUMN     "origem" TEXT NOT NULL,
ADD COLUMN     "responsavelTI" TEXT,
ADD COLUMN     "tipoAgenda" TEXT NOT NULL,
ADD COLUMN     "tiposAgenda" TEXT[],
ALTER COLUMN "status" SET DEFAULT 'Pendente';

-- DropTable
DROP TABLE "Historico";

-- CreateTable
CREATE TABLE "Dia" (
    "id" SERIAL NOT NULL,
    "solicitacaoId" INTEGER NOT NULL,
    "data" TEXT NOT NULL,
    "inicio" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,

    CONSTRAINT "Dia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HistoricoTI" (
    "id" SERIAL NOT NULL,
    "solicitacaoId" INTEGER NOT NULL,
    "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "usuario" TEXT NOT NULL,
    "acao" TEXT NOT NULL,
    "status" TEXT,

    CONSTRAINT "HistoricoTI_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Dia" ADD CONSTRAINT "Dia_solicitacaoId_fkey" FOREIGN KEY ("solicitacaoId") REFERENCES "Solicitacao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HistoricoTI" ADD CONSTRAINT "HistoricoTI_solicitacaoId_fkey" FOREIGN KEY ("solicitacaoId") REFERENCES "Solicitacao"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
