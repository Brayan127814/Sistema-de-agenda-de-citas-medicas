import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module';
import { AuthModule } from './auth/auth.module';
import { RolesModule } from './roles/roles.module';
import { CitasModule } from './citas/citas.module';
import { Usuario } from './usuarios/entities/usuario.entity';
import { Rol } from './roles/entity/rol.entity';
import { Cita } from './citas/entities/cita.entity';
import { ScheduleModule } from '@nestjs/schedule';




@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath:'.env'
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
         password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [Usuario,Rol,Cita],
        synchronize: true
        
      })
    }),
    ScheduleModule.forRoot(),
    UsuariosModule,
    AuthModule,
    RolesModule,
    CitasModule,


  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
