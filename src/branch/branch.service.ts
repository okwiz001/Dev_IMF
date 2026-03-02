import { Injectable } from '@nestjs/common';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Branch } from './entities/branch.entity';
import { Organization } from 'src/organization/entities/organization.entity';

@Injectable()
export class BranchService {
  constructor(
      @InjectRepository(Branch)
      private readonly branchRepository: Repository<Branch>,
      @InjectRepository(Organization)
      private readonly organizationRepository: Repository<Organization>,
    ) {}
 
  async create(createBranchDto: CreateBranchDto) {
    const organization = await this.organizationRepository.findOneByOrFail({
    id: createBranchDto.organizationId});
 
    const newBranch: Branch = new Branch();
        newBranch.street = createBranchDto.street;
        newBranch.city = createBranchDto.city;
        newBranch.state = createBranchDto.state;
        newBranch.postalCode = createBranchDto.postalCode;
        newBranch.country = createBranchDto.country;
        newBranch.organization = organization;
        const savedBranch = await this.branchRepository.save(newBranch);
   
        return savedBranch;
  }
 
  async findAll() {
    return await this.branchRepository.find();
  }
 
  async findOne(id: string) {
    return await this.branchRepository.findOne({where: {id: id}});
  }
 
  async update(id: string, updateBranchDto: UpdateBranchDto) {
    const organization = await this.organizationRepository.findOneByOrFail({
    id: updateBranchDto.organizationId});
 
    const foundBranch: Branch = await this.branchRepository.findOneOrFail({where: {id: id}});
        foundBranch.street = updateBranchDto.street || '';
        foundBranch.city = updateBranchDto.city || '';
        foundBranch.state = updateBranchDto.state || '';
        foundBranch.postalCode = updateBranchDto.postalCode || '';
        foundBranch.country = updateBranchDto.country || '';
        foundBranch.organization = organization;
        const savedBranch = await this.branchRepository.save(foundBranch);
   
        return savedBranch;
  }
 
  remove(id: string) {
    return this.branchRepository.delete(id);
  }
}