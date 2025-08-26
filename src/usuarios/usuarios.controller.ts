import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/guard/roles.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { Request } from '@nestjs/common';
import { Request as ExpressReques } from 'express'

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly usuariosService: UsuariosService) { }

  @Post('addUsers')
  create(@Body() createUsuarioDto: CreateUsuarioDto) {
    return this.usuariosService.create(createUsuarioDto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'paciente')
  @Get()
  async getuserAll() {
    return this.usuariosService.getAllUsers()
  }

  //Obtener un usuario por id
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin')
  @Get('/:id')
  async userId(@Param('id') id: number) {
    return this.usuariosService.getUserById(id)
  }
  //Actualizar datos de un usuario
  //Solo el admin o el paciente puede actualizar datos

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('Admin', 'paciente')
  @Patch('/:id')
  async actualizarDatos( @Param('id') id: number, @Body() datos: Partial<UpdateUsuarioDto>, @Request() req: ExpressReques & { user: { id: number, rol: string } }) {


    const rol = req.user.rol
    const userId = req.user.id

    return this.usuariosService.updatedate(id, datos, rol, userId)
  }



}
