import { Exclude } from "class-transformer";
import { IsNotEmpty, IsString } from "class-validator";
import { Role } from "src/roles/roles.enum";



export class UserDto {

    // role: Role;
    
    @IsString()
    firstName?: string;

    @IsString()
    lastName?: string;

    @IsString()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    password: string;
}