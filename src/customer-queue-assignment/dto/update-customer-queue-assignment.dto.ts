import { PartialType } from '@nestjs/swagger';
import { CreateCustomerQueueAssignmentDto } from './create-customer-queue-assignment.dto';

export class UpdateCustomerQueueAssignmentDto extends PartialType(CreateCustomerQueueAssignmentDto) {}
