import { Module } from '@nestjs/common';
import { CustomerQueueAssignmentService } from './customer-queue-assignment.service';
import { CustomerQueueAssignmentController } from './customer-queue-assignment.controller';

@Module({
  controllers: [CustomerQueueAssignmentController],
  providers: [CustomerQueueAssignmentService],
})
export class CustomerQueueAssignmentModule {}
