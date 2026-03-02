import { Module } from '@nestjs/common';
import { QueueService } from './queue.service';
import { QueueController } from './queue.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { queue } from 'rxjs';
import { Queue } from './entities/queue.entity';

@Module({
   imports:[TypeOrmModule.forFeature([Queue])],
  controllers: [QueueController],
  providers: [QueueService],
   exports:[QueueService]
})
export class QueueModule {}
