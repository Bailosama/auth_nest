import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { User } from './entities/user.entity';
@Injectable()
export class UserService {
  constructor(private prismaService: PrismaService) {}
 
 async findAll() : Promise<User[]> {
    const user = await this.prismaService.user.findMany({select: {id: true, lastname: true, firstname: true, email: true}});
    return user;
  }

 async findOne(id: string ,  options?: { select?: Record<string, boolean> }) : Promise<User>{

    const user = await  this.prismaService.user.findUnique({ where: { id } , select: options?.select });
    if (!user){
      throw new Error('User not found')
    }
    return user;
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return this.prismaService.user.update({
      where: { id },
      data: updateUserDto,
    });
  }

  remove(id: string) {
    return this.prismaService.user.delete({ where: { id } });
  }
}
