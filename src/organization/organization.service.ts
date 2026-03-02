import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrganizationDto } from './dto/create-organization.dto';
import { UpdateOrganizationDto } from './dto/update-organization.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from './entities/organization.entity';

@Injectable()
export class OrganizationService {
  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
  ) {}

  async findByIdOrFail(id: string): Promise<Organization> {
    const org = await this.organizationRepository.findOne({
      where: { id },
    });

    if (!org) {
      throw new NotFoundException(
        `Organization with id ${id} not found`,
      );
    }

    return org;
  }

  async create(createOrganizationDto: CreateOrganizationDto) {
    const newOrganization = this.organizationRepository.create({
      name: createOrganizationDto.name,
      email: createOrganizationDto.email,
      phoneNumber: createOrganizationDto.phoneNumber,
    });

    return await this.organizationRepository.save(newOrganization);
  }

  async findAll() {
    return await this.organizationRepository.find();
  }

  async findOne(id: string) {
    return await this.organizationRepository.findOne({ where: { id } });
  }

  async update(id: string, updateOrganizationDto: UpdateOrganizationDto) {
    const foundOrganization = await this.organizationRepository.findOneOrFail({
      where: { id },
    });

    foundOrganization.name = updateOrganizationDto.name || '';
    foundOrganization.email = updateOrganizationDto.email || '';
    foundOrganization.phoneNumber = updateOrganizationDto.phoneNumber || '';

    return await this.organizationRepository.save(foundOrganization);
  }

  remove(id: string) {
    return this.organizationRepository.delete(id);
  }
}