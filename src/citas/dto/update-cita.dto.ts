import { PartialType } from '@nestjs/mapped-types';
import { CreateCitaDTO } from './create-cita.dto';

export class UpdateCitaDto extends PartialType(CreateCitaDTO) {}
