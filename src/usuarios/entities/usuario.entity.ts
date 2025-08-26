import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne } from "typeorm";
import { Rol } from "src/roles/entity/rol.entity";
import { ESTADOUSUARIO } from "src/Enums/estadoUsuarios";
import { Exclude, Expose, Type } from "class-transformer";
import { Cita } from "src/citas/entities/cita.entity";

@Entity('usuarios')
export class Usuario {

    @PrimaryGeneratedColumn()
    @Expose()
    id: number

    @Expose()
    @Column()
    nombre: string
    

    @Column({ unique: true })
    @Expose()// MARCA LOS CAMPOS QUE SE DEBEN MOSTRAR EN LA REPUESTA
    // SI NO SE COLOCA AL USAR {excludeExtraneousValues: true} LOS CAMPOS NO SE MOSTRARAN
    correo: string

    @Column()
    @Exclude()//EVITA QUE SE INCLUYA ESTE CAMPO EN LA RESPUESTA
    contraseña: string

    @Column({ default: ESTADOUSUARIO.ACTIVO })
    @Expose()
    estado: string
    //Relacion muchos a uno un rol puede tener muchos usuarios y un usuario solo puede tener un rol
    @Expose()
    @ManyToOne(() => Rol, (rol) => rol.users)
    @Type(() => Rol)
    rol: Rol

    @Column({ nullable: true })
    @Expose()
    especializacion: string

    @OneToMany(()=>Cita,(ci)=>ci.doctor)
    citasDoctor:Cita[]

    @OneToMany(()=>Cita, (ci)=>ci.paciente)
    citasPaciente:Cita[]



}
