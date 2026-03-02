import { Module } from '@nestjs/common';
import { DepartmentService } from './department.service';
import { DepartmentController } from './department.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Department } from './entities/department.entity';
import { Branch } from 'src/branch/entities/branch.entity';

@Module({
   imports:[TypeOrmModule.forFeature([Department,Branch])],
  controllers: [DepartmentController],
  providers: [DepartmentService],
   exports:[DepartmentService]
})
export class DepartmentModule {}
