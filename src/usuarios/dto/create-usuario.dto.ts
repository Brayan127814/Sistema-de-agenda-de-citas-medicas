import { IsEmail, IsOptional, IsString, Length } from "class-validator";

export class CreateUsuarioDto {

    @IsString()
    @Length(5, 20)
    nombre: string

    @IsEmail()
    correo: string

    @IsString()
    @Length(5, 20)
    contraseña: string


    @IsString()
    @IsOptional()
    @Length(5, 20)
    especializacion?: string

}

