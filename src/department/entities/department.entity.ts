import { Branch } from "src/branch/entities/branch.entity";
import { Queue } from "src/queue/entities/queue.entity";
import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('departments')
export class Department {
    [x: string]: any;
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    name: string;
    @Column()
    email: string;
    @Column()
    phoneNumber: string;

    @ManyToOne(() => Branch, (branch) => branch.department)
  @JoinColumn({ name: 'branchId' })
  branch: Branch;
 
  @OneToMany(() => Queue, (queue) => queue.department)
  queues: Queue[];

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
