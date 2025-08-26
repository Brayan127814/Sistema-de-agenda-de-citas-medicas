import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import * as bcrypt from 'bcrypt'
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import passport, { use } from 'passport';
import { permisosTotal } from 'src/helpers/permisos.helpers';
import { JwtService } from '@nestjs/jwt';
@Injectable()
export class UsuariosService {

  constructor(
    @InjectRepository(Usuario)
    private readonly userRepository: Repository<Usuario>,
    private readonly jwtService : JwtService

  ) { }
  async create(createUsuarioDto: CreateUsuarioDto) {

    try {

      const hasPassword = await bcrypt.hash(createUsuarioDto.contraseña, 10)
      const newUsuario = this.userRepository.create({
        ...createUsuarioDto,
        contraseña: hasPassword
      })
      const saveUsers = await this.userRepository.save(newUsuario)

      // //Generar payload
      // const payload = {
      //    sub: saveUsers.id,
      //    correo: saveUsers.correo,
      //    rol: saveUsers.rol.roleName

      // }

      // //Generar token

      // const token  = this.jwtService.sign(payload)
      return plainToInstance(Usuario, saveUsers, { excludeExtraneousValues: true })

    } catch (error) {

      console.log('Error inprevisto: ', error)

      if (error instanceof HttpException) {
        throw error
      }

      throw new HttpException('Error interno del servidor: ', HttpStatus.INTERNAL_SERVER_ERROR)
    }

  }
  // Metodo para obtener el email para poder crear el login

  async getUserEmail(email: string) {
    try {

      const user = await this.userRepository.findOne({
        where: { correo: email },
        relations: ['rol']
      })

      if (!user) {
        throw new NotFoundException('Usuario no encontrado')
      }

      return user

    } catch (error) {
      console.log('error=>  ', error)
      if (error instanceof HttpException) {
        throw error
      }
      throw new HttpException('Error interno del servidor', HttpStatus.INTERNAL_SERVER_ERROR)

    }
  }

  //Obtner todos los usuarios
  async getAllUsers(): Promise<Usuario[]> {
    try {
      const users = await this.userRepository.find({
        relations: ['rol']
      })

      if (users.length === 0) return []
      return plainToInstance(Usuario, users, { excludeExtraneousValues: true })

      // return users
    } catch (error) {
      console.error(error)
      if (error instanceof HttpException) {
        throw error
      }

      throw new HttpException('error interno del servidor ', HttpStatus.INTERNAL_SERVER_ERROR)

    }
  }
  //OBTENER UN USUARIO POR ID
  async getUserById(id: number) {
    try {
      const user = await this.userRepository.findOne({
        where: { id },
        relations: ['rol']
      })

      if (!user) {
        throw new NotFoundException('Usuario no encontrado')

      }

      return plainToInstance(Usuario, user, { exposeDefaultValues: true })
    } catch (error) {
      console.error('Error inprevisto: ', error)

      if (error instanceof HttpException) {
        throw error
      }

      throw new HttpException('Error interno: ', HttpStatus.INTERNAL_SERVER_ERROR)


    }
  }
  //Actualizar datos del paciente
  async updatedate(id: number, datos: Partial<UpdateUsuarioDto>, rol: string, userId: number) {

    try {
      let usuario: Usuario | null = null
      console.log('rol de usuario:  ', rol)
      console.log('datos:  ', datos)

      if (!datos || Object.keys(datos).length === 0) {
        throw new HttpException('nose enviaron datos para actualizar', HttpStatus.BAD_REQUEST)
      }


      if (permisosTotal(rol)) {
        usuario = await this.userRepository.findOne({
          where: { id },
          relations: ['rol']
        })
      } else {
        usuario = await this.userRepository.findOne({
          where: {
            id: userId

          },

        })
      }
      if (!usuario) {
        throw new HttpException('Usuario no encontrado', HttpStatus.NOT_FOUND);
      }


      Object.keys(datos).forEach((key) => {
        if (datos[key] === undefined || datos[key] === null) {
          delete datos[key]
        }
      })

      //Si en los datos viene la contraseña se debe encriptar


      if (datos.contraseña) {
        datos.contraseña = await bcrypt.hash(datos.contraseña, 10)
      }
      let datosActualizados = this.userRepository.merge(usuario, datos)

      await this.userRepository.save(datosActualizados)
      return plainToInstance(Usuario, datosActualizados, { excludeExtraneousValues: true })
    } catch (error) {
      console.error('Error inesperado: ', error)

      if (error instanceof HttpException) {

        throw error
      }

      throw new HttpException('Error interno : ', HttpStatus.INTERNAL_SERVER_ERROR)

    }

  }
}


