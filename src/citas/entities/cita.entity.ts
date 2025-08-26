import { Expose } from "class-transformer";
import { join } from "path";
import { ESTADOCITAS } from "src/Enums/estodoCitas.enum";
import { MOTIVOS } from "src/Enums/motivos.enum";
import { Usuario } from "src/usuarios/entities/usuario.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity('citas')
export class Cita {
    @PrimaryGeneratedColumn()
    @Expose()
    id: number

    @Expose()
    @Column()
    fecha: Date


    @Expose()
    @Column({ type: 'enum', enum: MOTIVOS })
    motivo: string


    @Expose()
    @Column({ type: 'enum', enum: ESTADOCITAS, default: ESTADOCITAS.ACTIVA })
    estado: string


    @Expose()
    @ManyToOne(() => Usuario, (doc) => doc.citasDoctor)
    @JoinColumn({ name: 'doctorColum' })
    doctor: Usuario

    @Expose()
    @ManyToOne(() => Usuario, (pa) => pa.citasPaciente)
    @JoinColumn({ name: 'pacienteId' })
    paciente: Usuario

}
