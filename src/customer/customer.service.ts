import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './entities/customer.entity';

@Injectable()
export class CustomerService {
  constructor(
    @InjectRepository(Customer)
    private readonly customerRepository: Repository<Customer>,
  ) {}
 
  async create(createCustomerDto: CreateCustomerDto) {
    const newCustomer: Customer = new Customer();
    newCustomer.name = createCustomerDto.name;
    newCustomer.email = createCustomerDto.email;
    newCustomer.phoneNumber = createCustomerDto.phoneNumber;
    const savedCustomer = await this.customerRepository.save(newCustomer);
 
    return savedCustomer;
  }
 
  async findAll() {
    return await this.customerRepository.find();
  }
 
  async findOne(id: string) {
    return await this.customerRepository.findOne({ where: { id: id } });
  }
 
  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    const foundCustomer: Customer = await this.customerRepository.findOneOrFail({
      where: { id: id },
    });
    foundCustomer.name = updateCustomerDto.name || '';
    foundCustomer.email = updateCustomerDto.email || '';
    foundCustomer.phoneNumber = updateCustomerDto.phoneNumber || '';
    const savedCustomer = await this.customerRepository.save(foundCustomer);
 
    return savedCustomer;
  }
 
  remove(id: string) {
    return this.customerRepository.delete(id);
  }
}
