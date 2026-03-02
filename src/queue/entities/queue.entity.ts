import { Department } from "src/department/entities/department.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('queue')
export class Queue {
@PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    queueNumber: number;
    @Column()
    queueDate: Date;

  @ManyToOne(() => Department, department => department.queues)
    @JoinColumn({name: "departmentId"})
    department: Department;

    @CreateDateColumn({  
      type:'timestamp',
      default: () => 'CURRENT_TIMESTAMP(6)'
    })
    createdAt: Date;
    
    @UpdateDateColumn({  
      type:'timestamp',
      default: () => 'CURRENT_TIMESTAMP(6)',
      onUpdate:'CUTTENT_TIMESTAMP(6)',
    })
    updatedAt: Date;
    
}