import { Injectable, NotFoundException } from '@nestjs/common';
import { loginAuthDto } from './dto/login-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { registerAuthDto } from './dto/register-auth.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
 constructor(private prismaService: PrismaService , private jwtService: JwtService) {}
 async login(loginAuthDto: loginAuthDto) {
   const {email, password} = loginAuthDto;
   const user = await this.prismaService.user.findUnique({where: {email}})
   if(!user){
    throw new NotFoundException('User not found')
   }
  const passwordIsCorrect = await bcrypt.compare(password, user.password)
  if(!passwordIsCorrect){
    throw new Error('Invalid password')
  }
  const userRoles = await this.prismaService.userRoles.findMany({
    where: {userId: user.id},
    include: {role: true}
  })
  const roleNames = userRoles.map(ur => ur.role.name)
   const token = this.jwtService.sign({id: user.id})
   return {
    data : user,
    userRoles: roleNames,
    message: 'User logged in successfully',
    token,
   };
  
    
  }
  async register (registerAuthDto: registerAuthDto ){
    const {lastname, firstname, email, password} = registerAuthDto;
    const user = await this.prismaService.user.findUnique({where: {email: email}})
    if(user){
      throw new Error('User already exists')
    }
    const hashPassword = await bcrypt.hash(password, 10)
    
    const newUser = await this.prismaService.user.create({
      data: {
        lastname, 
        firstname, 
        email, 
        password: hashPassword
      }
    })
    
   const userRoles=  await this.defaultRole(newUser.id)
    const token = this.jwtService.sign({id: newUser.id})
    const users = {
        id: newUser.id,
        lastname: newUser.lastname,
        firstname: newUser.firstname,
        email: newUser.email
       

    };
    return {
      data : users,
      userRoles,
      message: 'User registered successfully',
      token
    };
  }
  async defaultRole (userId : string){
    const role = await this.prismaService.role.findFirst({where: {name: 'Client'}})
    if(!role){
      throw new Error('Role not found')
    }
    await this.prismaService.userRoles.create({data: {userId, roleId: role.id}})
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
