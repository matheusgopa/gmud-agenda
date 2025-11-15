export class UpdateStatusDto {
  @IsString()
  status: string;

  @IsString()
  usuario: string;

  @IsOptional()
  @IsString()
  comentario?: string;
}
