import { Module } from '@nestjs/common';
import { CitasService } from './citas.service';
import { CitasController } from './citas.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cita } from './entities/cita.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([Cita,Usuario])
  ],
  controllers: [CitasController],
  providers: [CitasService],
})
export class CitasModule {}
