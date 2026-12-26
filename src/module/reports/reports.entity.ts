import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';


@Entity()
export class ReportEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  car: number;

  @Column()
  model:string
}
