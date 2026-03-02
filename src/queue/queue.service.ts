import { Injectable } from '@nestjs/common';
import { CreateQueueDto } from './dto/create-queue.dto';
import { UpdateQueueDto } from './dto/update-queue.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Queue } from './entities/queue.entity';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(Queue)
    private readonly queueRepository: Repository<Queue>,
  ){}
 
  async create(createQueueDto: CreateQueueDto) {
    const newQueue: Queue = new Queue();
    newQueue.queueNumber = createQueueDto.queueNumber;
    newQueue.queueDate = createQueueDto.queueDate;
    const savedQueue = await this.queueRepository.save(newQueue);
 
    return savedQueue;
  }
 
  async findAll() {
    return await this.queueRepository.find();
  }
 
  async findOne(id: string) {
    return await this.queueRepository.findOne({where: {id: id}});
  }
 
  async update(id: string, updateQueueDto: UpdateQueueDto) {
 
    const foundQueue: Queue = await this.queueRepository.findOneOrFail({where: { id: id}});
    const savedQueue = await this.queueRepository.save(foundQueue);
 
    return savedQueue;
  }
 
  remove(id: string) {
    return this.queueRepository.delete(id);
  }
}
