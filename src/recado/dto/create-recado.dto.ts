import { IsNotEmpty, IsPositive, IsString, MaxLength } from 'class-validator';

export class CreateRecadoDto {
  @IsString()
  @MaxLength(255)
  @IsNotEmpty({ message: 'Recado não pode ser enviado sem conteúdo.' })
  readonly texto: string;

  @IsPositive()
  remetenteId: number;

  @IsPositive()
  destinatarioId: number;

  // ANTERIOR ÀS ALTERAÇÕES

  // @IsString()
  // @MaxLength(65)
  // @IsNotEmpty({ message: 'Recado não pode ser enviado sem remetente.' })
  // readonly remetente: string; // futuramente vai virar user

  // @IsString()
  // @MaxLength(65)
  // @IsNotEmpty({ message: 'Recado não pode ser enviado sem destinatário.' })
  // readonly destinatario: string; // futuramente vai virar user
}
