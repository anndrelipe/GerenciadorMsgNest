import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecadoDto } from './dto/create-recado.dto';
import { UpdateRecadoDto } from './dto/update-recado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recado } from './entities/recado.entity';
import { PessoaService } from 'src/pessoa/pessoa.service';
import { PaginationDto } from 'src/common/dto/pagination.dto';

@Injectable()
export class RecadoService {
  constructor(
    @InjectRepository(Recado)
    private readonly recadoRepository: Repository<Recado>,
    private readonly pessoaService: PessoaService,
  ) {}

  async create(createRecadoDto: CreateRecadoDto): Promise<Recado> {
    const { remetenteId, destinatarioId } = createRecadoDto;

    const remetente = await this.pessoaService.findOne(remetenteId);
    const destinatario = await this.pessoaService.findOne(destinatarioId);

    const recado: Recado = this.recadoRepository.create({
      ...createRecadoDto,
      remetente,
      destinatario,
    });
    return await this.recadoRepository.save(recado);
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit = 10, offset = 0 } = paginationDto;

    return await this.recadoRepository.find({
      take: limit,
      skip: offset,
      relations: ['remetente', 'destinatario'],
      order: {
        id: 'desc',
      },
      select: {
        remetente: {
          id: true,
          nome: true,
        },
        destinatario: {
          id: true,
          nome: true,
        },
      },
    });
  }

  async findOne(id: number) {
    const recado = await this.recadoRepository.findOne({
      where: {
        id,
      },
      relations: ['remetente', 'destinatario'],
      order: {
        id: 'desc',
      },
      select: {
        remetente: {
          id: true,
          nome: true,
        },
        destinatario: {
          id: true,
          nome: true,
        },
      },
    });

    if (!recado) {
      throw new NotFoundException(
        'Não foi encontrado nenhum recado com o id: ' + id,
      );
    }

    return recado;
  }

  async update(id: number, updateRecadoDto: UpdateRecadoDto) {
    const recado: Recado | undefined = await this.findOne(id);

    recado.lido = updateRecadoDto?.lido ?? recado.lido;
    recado.texto = updateRecadoDto?.texto ?? recado.texto;

    return await this.recadoRepository.save(recado);
  }

  async remove(id: number): Promise<void> {
    const resultado = await this.recadoRepository.delete(id);

    if (resultado.affected == 0) {
      throw new NotFoundException(
        'Não foi encontrado nenhum recado com o id: ' + id,
      );
    }
  }
}
