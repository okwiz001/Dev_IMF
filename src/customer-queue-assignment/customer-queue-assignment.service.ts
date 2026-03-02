import { Injectable } from '@nestjs/common';
import { CreateCustomerQueueAssignmentDto } from './dto/create-customer-queue-assignment.dto';
import { UpdateCustomerQueueAssignmentDto } from './dto/update-customer-queue-assignment.dto';

@Injectable()
export class CustomerQueueAssignmentService {
  create(createCustomerQueueAssignmentDto: CreateCustomerQueueAssignmentDto) {
    return 'This action adds a new customerQueueAssignment';
  }

  findAll() {
    return `This action returns all customerQueueAssignment`;
  }

  findOne(id: number) {
    return `This action returns a #${id} customerQueueAssignment`;
  }

  update(id: number, updateCustomerQueueAssignmentDto: UpdateCustomerQueueAssignmentDto) {
    return `This action updates a #${id} customerQueueAssignment`;
  }

  remove(id: number) {
    return `This action removes a #${id} customerQueueAssignment`;
  }
}
