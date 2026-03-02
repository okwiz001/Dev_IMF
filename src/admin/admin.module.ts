import { Module } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminController } from './admin.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Admin } from './entities/admin.entity';
import { OrganizationModule } from 'src/organization/organization.module';
import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';

@Module({
  imports:[
    TypeOrmModule.forFeature([Admin, AdminBranchAssignment]),
  OrganizationModule,
],
  controllers: [AdminController],
  providers: [AdminService],
  exports:[AdminService]
})
export class AdminModule {}
