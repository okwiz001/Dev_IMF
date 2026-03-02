import { Injectable } from '@nestjs/common';
import { CreateDepartmentDto } from './dto/create-department.dto';
import { UpdateDepartmentDto } from './dto/update-department.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Branch } from 'src/branch/entities/branch.entity';
import { Repository } from 'typeorm';
import { Department } from './entities/department.entity';

@Injectable()
export class DepartmentService {
  constructor(
    @InjectRepository(Department)
    private readonly departmentRepository: Repository<Department>,
     @InjectRepository(Branch)
    private readonly branchRepository: Repository<Branch>
  ){}
 
  async create(createDepartmentDto: CreateDepartmentDto) {
    const branch = await this.branchRepository.findOneByOrFail({id: createDepartmentDto.branchId})
 
    const newDepartment: Department = new Department();
    newDepartment.name = createDepartmentDto.name;
    newDepartment.email = createDepartmentDto.email;
    newDepartment.phoneNumber = createDepartmentDto.phoneNumber;
    newDepartment.branch = branch;
    const savedDepartment = await this.departmentRepository.save(newDepartment);
 
    return savedDepartment;
  }
 
  async findAll() {
    return await this.departmentRepository.find();
  }
 
  async findOne(id: string) {
    return await this.departmentRepository.findOne({where: {id: id}});
  }
 
  async update(id: string, updateDepartmentDto: UpdateDepartmentDto) {
    const branch = await this.branchRepository.findOneByOrFail({id: updateDepartmentDto.branchId})
 
    const foundDepartment: Department = await this.departmentRepository.findOneOrFail({where: {id: id}});
    foundDepartment.name = updateDepartmentDto.name || '';
    foundDepartment.email = updateDepartmentDto.email || '';
    foundDepartment.phoneNumber = updateDepartmentDto.phoneNumber || '';
    foundDepartment.branch = branch;
    const savedDepartment = await this.departmentRepository.save(foundDepartment);
   
    return savedDepartment;;
  }
 
  remove(id: string) {
    return this.departmentRepository.delete(id);
  }
}