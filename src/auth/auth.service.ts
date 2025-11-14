import { Injectable, NotFoundException } from '@nestjs/common';
import { loginAuthDto } from './dto/login-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthService {
 constructor(private prismaService: PrismaService , private jwtService: JwtService) {}
 async login(loginAuthDto: loginAuthDto) {
    const {email, password} = loginAuthDto;
    const user = await this.prismaService.user.findUnique({where: {email}})
   if(!user){
    throw new NotFoundException('User not found')
   }
   if(user.password !== password){
   throw new Error('Invalid password')
   }
   const token = this.jwtService.sign({id: user.id})
   return {
    data : user,
    message: 'User logged in successfully',
    token
   };
    
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
