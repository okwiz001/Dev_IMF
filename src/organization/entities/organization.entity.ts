import { Admin } from 'src/admin/entities/admin.entity';
import { Branch } from 'src/branch/entities/branch.entity';
import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
 
@Entity('organization')
export class Organization {
  @PrimaryGeneratedColumn('uuid')
  id: string;
  @Column()
  name: string;
  @Column()
  email: string;
  @Column()
  phone_number: string;
 
  @OneToMany(() => Admin, admin => admin.organization)
  admins: Admin[];

  @OneToMany(() => Branch, branch => branch.organization)
  branch: Branch[];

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
  phoneNumber: string;
  
}
 