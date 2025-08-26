import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Usuario } from "src/usuarios/entities/usuario.entity";
import { Expose } from "class-transformer";
@Entity('roles')
export class Rol {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    @Expose()
    roleName: string
    @Expose()
    @Column()
    descripcion: string
    @Expose()
    @OneToMany(() => Usuario, (user) => user.rol)
    users: Usuario[]
}