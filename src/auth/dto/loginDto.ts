import { IsEmail, IsString } from "class-validator";


export class loginDto {
    @IsEmail()
    correo: string
    @IsString()
    contraseña: string
}