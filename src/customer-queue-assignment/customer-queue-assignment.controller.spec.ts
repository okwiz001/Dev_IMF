import { Test, TestingModule } from '@nestjs/testing';
import { CustomerQueueAssignmentController } from './customer-queue-assignment.controller';
import { CustomerQueueAssignmentService } from './customer-queue-assignment.service';

describe('CustomerQueueAssignmentController', () => {
  let controller: CustomerQueueAssignmentController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CustomerQueueAssignmentController],
      providers: [CustomerQueueAssignmentService],
    }).compile();

    controller = module.get<CustomerQueueAssignmentController>(CustomerQueueAssignmentController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
