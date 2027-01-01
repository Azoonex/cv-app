import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity()
export class VehicleEntity {
  @PrimaryGeneratedColumn()
  id: string;

  @CreateDateColumn()
  date: Date;

  @Column()
  odometer: number;

  @Column()
  quantity: number;

  @Column()
  unit: string;

  @Column()
  totalCost: number;

  @Column()
  pricePerUnit: number;

  @Column()
  name: number;

  @Column()
  model: string;
}
