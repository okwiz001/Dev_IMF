import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Branch } from '../../branch/entities/branch.entity';
import { Organization } from 'src/organization/entities/organization.entity';
import { AdminBranchAssignment } from 'src/admin_branch_assignment/entities/admin_branch_assignment.entity';

@Entity("admin")
export class Admin {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  phoneNumber: string;

  @ManyToOne(() => Organization, (organization) => organization.admins, {
    nullable: false,
  })
  @JoinColumn({ name: 'organization_id' })
  organization: Organization;

  @Column()
  organizationId: string;

  @ManyToOne(() => Branch, { nullable: false })
  @JoinColumn({ name: 'branch_id' })
  branch: Branch;
  @OneToMany(
    () => AdminBranchAssignment,
    (adminBranchAssignment) => adminBranchAssignment,
  )
  adminBranchAssignments: AdminBranchAssignment[];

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
