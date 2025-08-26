import { ForbiddenException, HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCitaDTO } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cita } from './entities/cita.entity';
import { Repository } from 'typeorm';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { permisosTotal } from 'src/helpers/permisos.helpers';
import { plainToInstance } from 'class-transformer';
import { Rol } from 'src/roles/entity/rol.entity';
import { ESTADOCITAS } from 'src/Enums/estodoCitas.enum';

@Injectable()
export class CitasService {

  constructor(
    @InjectRepository(Cita)
    private readonly citaRepo: Repository<Cita>,
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>
  ) { }
  async create(createCitaDto: CreateCitaDTO, pacienteId: number, rol: string) {
    try {

      let mañana = new Date()
      mañana.setDate(mañana.getDate() + 1)
      let fechaCita = new Date(createCitaDto.fecha)
      if (fechaCita.getTime() < mañana.getTime()) {

        throw new NotFoundException('La fecha se debe realizar minimo con un día de anticipación')
      }


      /*
      En caso de que el que vaya a crear la cita sea un Admin
      o sea por telefono en ese caso seria un acesor o recepcionista
      */
      let usuario: Usuario | null = null
      if (permisosTotal(rol)) {

        usuario = await this.usuarioRepo.findOne({
          where: { id: createCitaDto.pacienteId }
        })
      }
      else {
        usuario = { id: pacienteId } as Usuario

      }

      //Buscar doctores

      let doctores = await this.usuarioRepo.find({
        where: { rol: { roleName: 'Doctor' } },
        relations: ['rol']
      })


      let doctorCoincidente = doctores.find(doc => doc.especializacion === createCitaDto.motivo)

      if (!doctorCoincidente) {
        throw new NotFoundException('No se encontró un doctor con esa especialidad');
      }

      const disponible = await this.createAppointment(createCitaDto.doctorColum, createCitaDto.fecha)
      if (!disponible) {
        throw new NotFoundException('El doctor no cuenta con disponibilidad')
      }
      //Crear cita 

      let newCita = this.citaRepo.insert(
        {
          fecha: createCitaDto.fecha,
          motivo: createCitaDto.motivo,
          doctor: { id: doctorCoincidente.id },
          paciente: { id: usuario?.id }
        }
      )



     

      return plainToInstance(Cita, newCita, { excludeExtraneousValues: true })






    } catch (error) {

      console.error(error)
      if (error instanceof HttpException) {
        throw error
      }

      throw new HttpException('error interno  ', HttpStatus.INTERNAL_SERVER_ERROR)

    }
  }


  //Obtener todas las citas de un usuario

  async getAllCitasUsers(paciente: number, rol: string): Promise<Cita[]> {


    try {
      let citas: Cita[] = []

      if (permisosTotal(rol)) {

        citas = await this.citaRepo.find({


          relations: ['doctor', 'paciente']

        })
      } else {
        citas = await this.citaRepo.find({
          where: { paciente: { id: paciente } },
          relations: ['doctor', 'paciente']
        })
      }

      if (citas.length === 0) {

         return []
      }

      return plainToInstance(Cita, citas, { excludeExtraneousValues: true })

    } catch (error) {
      console.error(error)
      if (error instanceof HttpException) {
        throw error
      }

      throw new HttpException('error interno  ', HttpStatus.INTERNAL_SERVER_ERROR)

    }

  }


  //Otener una cita en especifico

  async getCitaByiD(id: number, rol: string, paciente: number) {


    try {
      let cita: Cita | null = null

      if (permisosTotal(rol)) {
        cita = await this.citaRepo.findOne({

          where: { id },
          relations: ['paciente', 'doctor']

        })
      } else {

        cita = await this.citaRepo.findOne({
          where: {
            id: Number(id),
            paciente: { id: Number(paciente) }
          },
          relations: ['paciente', 'doctor']
        })

      }

      //
      if (!cita) {
        throw new NotFoundException()
      }

      //Retornar la respuesta
      return plainToInstance(Cita, cita, { excludeExtraneousValues: true })
    } catch (error) {

      console.error('error inesperado: ', error)
      if (error instanceof HttpException) {
        throw error
      }
      throw new HttpException('Error interno: ', HttpStatus.INTERNAL_SERVER_ERROR)

    }

  }

  //CANCELAR CITA
  async cacelCita(citaId: number, rol: string, usuarioid: number) {
    try {
      // Ocupamos el metodo getCitaById para obtener la cita
      //así se evita duplicar codigo
      let cita = await this.getCitaByiD(citaId, rol, usuarioid)
      /*
      Segunda capa
      * si el id del paciente no es el mismo que esta en la cita
      significa que la cita no le pertenece a el por lo tanto no tien los permisos
      * si los roles son difernetes a Admin y Doctor tampoco tiene los permisos
      */
      if (!permisosTotal(rol) && cita.paciente.id !== usuarioid) {
        throw new ForbiddenException('No tiens permiso para cancelar esta cita')
      }
      /*
          Si el rol es Doctor y es el mismo doctor que tiene asignado la cita
          este puede cancelar la cita
      */
     console.log(usuarioid)
      if (rol === 'Doctor' && cita.doctor.id !==usuarioid) {
        throw new ForbiddenException('No tiens permiso para cancelar esta cita')
      }


      if (cita.estado === ESTADOCITAS.CANCELADA) {

        throw new NotFoundException('La cita ya esta cacelada')
      }
      cita.estado = ESTADOCITAS.CANCELADA

      await this.citaRepo.save(cita)

      return {
        message: 'Cita cancelada con exito'
      }
    } catch (error) {
      console.error('Error inesperado: ', error)

      if (error instanceof HttpException) {
        throw error
      }

      throw new HttpException('Error interno :', HttpStatus.INTERNAL_SERVER_ERROR)
    }
  }
  async createAppointment(doctorId: number, fechaCita: string) {


    const existe = await this.citaRepo.findOne({
      where: {
        doctor: { id: doctorId },
        fecha: new Date(fechaCita)

      }, relations: ['doctor']
    })

    return !existe


  }


}
