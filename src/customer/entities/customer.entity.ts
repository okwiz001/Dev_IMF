import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('customers')
export class Customer {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    @Column()
    name: string;
    @Column()
    email: string;
    @Column()
    phoneNumber: string;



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
