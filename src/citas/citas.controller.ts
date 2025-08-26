import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CitasService } from './citas.service';
import { CreateCitaDTO } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/guard/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Request } from '@nestjs/common';
import { Request as ExpressRequest } from 'express'

@Controller('citas')
export class CitasController {
  constructor(private readonly citasService: CitasService) { }
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'paciente')
  @Post('addCitas')
  create(@Body() createCitaDto: CreateCitaDTO, @Request() req: ExpressRequest & { user: { id: number, rol: string } }) {
    const rol = req.user.rol
    const pacienteId = req.user.id
    return this.citasService.create(createCitaDto, pacienteId, rol)

  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'paciente')
  @Get()
  async todasCitas(@Request() req: ExpressRequest & { user: { id: number, rol: string } }) {

    const paciente = req.user.id
    const rol = req.user.rol

    return this.citasService.getAllCitasUsers(paciente, rol)

  }

  //Obtener una cita en especifico
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'paciente', 'Doctor')
  @Get(':id')
  async citaByID(@Param('id') id: number, @Request() req: ExpressRequest & { user: { id: number, rol: string } }) {
    
    const paciente = req.user.id

    return this.citasService.getCitaByiD(id, req.user.rol, paciente)

  }


  //Cancelar cita
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'paciente', 'Doctor')
  @Patch(':id')
  async cancel(@Param('id') id: number, @Request() req: ExpressRequest & { user: { id: number, rol: string } }) {

    const paciente = req.user.id
    const rol = req.user.rol
    return this.citasService.cacelCita(id, rol, paciente)

  }







}
