import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/prisma.service';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UsersService {

   constructor(private prisma: PrismaService, private jwtService: JwtService){

   }
   async signup(payload: UserDto): Promise<UserDto> {

        const existingUser  = await this.prisma.user.findFirst({
            where: {
                email: payload.email
            }
        })
        if (existingUser) {
            throw new BadRequestException('User already exists');
        } 
        const hashedPassword = await bcrypt.hash(payload.password, 10);
        payload.password = hashedPassword;


     return await this.prisma.user.create({
        data: payload,
        select: {
            id: true,
            email: true,
            password: true,
        }
      })


    }



  async  login(loginDto: LoginDto): Promise<{accessToken: string}> {
    const user = await this.prisma.user.findFirst({
        where: {
            email: loginDto.email
        }
    })

    if(!user){
        throw new BadRequestException('Invalid email');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if(!isPasswordValid){
        throw new UnauthorizedException('Invalid password');
    }
    

    const token = await this.jwtService.signAsync({
        id: user.id,
        email: user.email, 
        role: user.role});
    return {accessToken: token};
        

    }
}
 