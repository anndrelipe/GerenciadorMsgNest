import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateRecadoDto {
  @IsString()
  @MaxLength(255)
  @IsNotEmpty({ message: 'Recado não pode ser enviado sem conteúdo.' })
  readonly texto: string;

  @IsString()
  @MaxLength(65)
  @IsNotEmpty({ message: 'Recado não pode ser enviado sem remetente.' })
  readonly remetente: string; // futuramente vai virar user

  @IsString()
  @MaxLength(65)
  @IsNotEmpty({ message: 'Recado não pode ser enviado sem destinatário.' })
  readonly destinatario: string; // futuramente vai virar user
}
