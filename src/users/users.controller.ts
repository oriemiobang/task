import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { UserDto } from './dto/user.dto';
import { first } from 'rxjs';
import { UsersService } from './users.service';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './auth/auth.guard';
import { request, Request } from 'express';
@Controller('auth')
export class UsersController {
    constructor(private userService: UsersService){}    

    @Post('/signup')
   async signup(@Body() body: UserDto){
        return await this.userService.signup(body);
    }


    @Post('/login')
    async login(@Body() body: LoginDto){
        return await this.userService.login(body);
    }


    @UseGuards(AuthGuard)
    @Get('/profile')
    async getProfile(@Req() req){
        return  req.user
    }
}
 