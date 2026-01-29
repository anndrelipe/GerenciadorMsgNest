import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRecadoDto } from './dto/create-recado.dto';
import { UpdateRecadoDto } from './dto/update-recado.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recado } from './entities/recado.entity';

@Injectable()
export class RecadoService {
  constructor(
    @InjectRepository(Recado)
    private readonly recadoRepository: Repository<Recado>,
  ) {}

  async create(createRecadoDto: CreateRecadoDto): Promise<Recado> {
    const recado: Recado = this.recadoRepository.create({
      ...createRecadoDto,
    });
    return this.recadoRepository.save(recado);
  }

  async findAll() {
    return await this.recadoRepository.find();
  }

  async findOne(id: number) {
    const recado = await this.recadoRepository.findOneBy({ id });

    if (!recado) {
      throw new NotFoundException(
        'Não foi encontrado nenhum recado com o id: ' + id,
      );
    }

    return recado;
  }

  async update(id: number, updateRecadoDto: UpdateRecadoDto) {
    const recado: Recado | undefined = await this.recadoRepository.preload({
      id,
      ...updateRecadoDto,
    });

    if (!recado) {
      throw new NotFoundException(
        'Não foi encontrado nenhum recado com o id: ' + id,
      );
    }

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
