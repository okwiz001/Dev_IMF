import { Module } from '@nestjs/common';
import { AdminBranchAssignmentService } from './admin_branch_assignment.service';
import { AdminBranchAssignmentController } from './admin_branch_assignment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminBranchAssignment } from './entities/admin_branch_assignment.entity';
import { Admin } from 'src/admin/entities/admin.entity';
import { Branch } from 'src/branch/entities/branch.entity';

@Module({
  imports:[TypeOrmModule.forFeature([AdminBranchAssignment, Admin,Branch])],
  controllers: [AdminBranchAssignmentController],
  providers: [AdminBranchAssignmentService],
  exports: [AdminBranchAssignmentService],
  
})
export class AdminBranchAssignmentModule {}



