import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RedisModule } from './core/redis';
import { UsersModule } from './module/users/users.module';
import { ReportsModule } from './module/reports/reports.module';
import { UserEntity } from './module/users/user.entity';
import { ReportEntity } from './module/reports/reports.entity';
import { VehicleModule } from './module/vehicle/vehicle.module';
import { VehicleController } from './module/vehicle/vehicle.controller';
import { VehicleService } from './module/vehicle/vehicle.service';
import { VehicleEntity } from './module/vehicle/vehicle.entity';
export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // RedisModule,
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      entities: [UserEntity,ReportEntity,VehicleEntity],
      synchronize: true,
    }),
    UsersModule,
    ReportsModule,
    VehicleModule,
    
  ],
  controllers: [AppController, VehicleController],
  providers: [AppService, VehicleService],
})
export class AppModule {}
