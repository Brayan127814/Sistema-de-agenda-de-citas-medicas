import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto } from './dto/loginDto';

@Controller('auth')
export class AuthController {

    constructor(private readonly autService: AuthService) { }
    @Post('login')
    async login(@Body() datos: loginDto) {

        const { correo, contraseña } = datos
        return this.autService.inicioSesion(correo, contraseña)
    }
}
