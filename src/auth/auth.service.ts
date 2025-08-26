import { HttpException, HttpStatus, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { strict } from 'assert';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { UsuariosService } from 'src/usuarios/usuarios.service';
import * as bcrypt from 'bcrypt'
import { HttpErrorByCode } from '@nestjs/common/utils/http-error-by-code.util';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UsuariosService,
        private readonly jwtService: JwtService

    ) { }


    //Metodo para inicio de sesion

    async inicioSesion(correo: string, contraseña: string) {

        try {
            const user = await this.userService.getUserEmail(correo)
            if (!user) {
                throw new NotFoundException()
            }

            //Comparar contraseña
            const isMath = await bcrypt.compare(contraseña, user.contraseña)
            if (!isMath) {
                throw new UnauthorizedException()
            }

            //Crear el cuerpo del payload
            const payload = { sub: user.id, correo: user.correo, rol: user.rol.roleName }

            //Generar token
            console.log(payload.rol)

            const token = this.jwtService.sign(payload)

            return {
                message: 'Succebool',
                success:true,
                token
            }
        } catch (error) {

            console.log('error', error)
            if (error instanceof HttpException) {
                throw error
            }
            throw new HttpException('Error interno del servidor  ', HttpStatus.INTERNAL_SERVER_ERROR)
        }

    }
}
