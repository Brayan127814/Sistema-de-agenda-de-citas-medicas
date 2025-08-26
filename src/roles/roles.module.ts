import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Rol } from './entity/rol.entity';

@Module({
    imports:[
        TypeOrmModule.forFeature([Rol])
    ]
})
export class RolesModule {}
