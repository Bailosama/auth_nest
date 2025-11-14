import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Role } from './entities/role.entity';
@Injectable()
export class RoleService {
  constructor(private prismaService: PrismaService) {}
 async create(createRoleDto: CreateRoleDto) {
    const {name , description} = createRoleDto;
    const role =await this.prismaService.role.create({data: {name , description}})
    return role;
  }

  async findAll(): Promise<Role[]> {
   const roles = await this.prismaService.role.findMany()
   return roles;
  }

  findOne(id: number) {
    return `This action returns a #${id} role`;
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    return `This action updates a #${id} role`;
  }

  remove(id: number) {
    return `This action removes a #${id} role`;
  }
}
