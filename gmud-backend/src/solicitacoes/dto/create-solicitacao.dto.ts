import { IsArray, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateSolicitacaoDto {
  @IsString()
  @IsNotEmpty()
  solicitante: string;

  @IsString()
  @IsNotEmpty()
  origem: string;

  @IsString()
  @IsNotEmpty()
  tipoAgenda: string;

  @IsArray()
  tiposAgenda: string[];

  @IsOptional()
  dias?: {
    data: string;
    inicio: string;
    tipo: string;
  }[];

  @IsOptional()
  @IsString()
  observacao?: string;

  @IsOptional()
  @IsString()
  anexo?: string;
}
