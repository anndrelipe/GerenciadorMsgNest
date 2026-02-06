import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePessoaDto } from './dto/create-pessoa.dto';
import { UpdatePessoaDto } from './dto/update-pessoa.dto';
import { Pessoa } from './entities/pessoa.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class PessoaService {
  constructor(
    @InjectRepository(Pessoa)
    private readonly pessoaRepository: Repository<Pessoa>,
  ) {}

  async create(createPessoaDto: CreatePessoaDto): Promise<Pessoa> {
    try {
      const { password, ...rest } = createPessoaDto;
      const pessoa: Pessoa = this.pessoaRepository.create({
        ...rest,
        passwordHash: password,
      });
      return await this.pessoaRepository.save(pessoa);
    } catch (err) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (err.code === '23505') {
        throw new ConflictException('Esse email já está em uso');
      }
      throw err;
    }
  }

  async findAll(): Promise<Pessoa[]> {
    return await this.pessoaRepository.find();
  }

  async findOne(id: number): Promise<Pessoa> {
    const pessoa: Pessoa | null = await this.pessoaRepository.findOneBy({ id });
    if (!pessoa) {
      throw new NotFoundException(
        'Não foi encontrado nenhuma pessoa com o id: ' + id,
      );
    }
    return pessoa;
  }

  async update(id: number, updatePessoaDto: UpdatePessoaDto): Promise<Pessoa> {
    const pessoa: Pessoa | undefined = await this.pessoaRepository.preload({
      id,
      ...updatePessoaDto,
    });
    if (!pessoa) {
      throw new NotFoundException(
        'Não foi encontrado nenhuma pessoa com o id: ' + id,
      );
    }
    return await this.pessoaRepository.save(pessoa);
  }

  async remove(id: number): Promise<void> {
    const resultado = await this.pessoaRepository.delete(id);
    if (resultado.affected == 0) {
      throw new NotFoundException(
        'Não foi encontrado nenhuma pessoa com o id: ' + id,
      );
    }
  }
}
