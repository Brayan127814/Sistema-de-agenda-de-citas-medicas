import { IsDateString, IsEnum, IsInt, IsOptional, IsString, Length } from "class-validator";
import { MOTIVOS } from "src/Enums/motivos.enum";



export class CreateCitaDTO {

    @IsDateString()
    fecha: string

    @IsEnum(MOTIVOS)
    motivo:MOTIVOS

    @IsInt()
    doctorColum: number

    @IsInt()
    pacienteId: number




}