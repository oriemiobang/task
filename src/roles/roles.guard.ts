import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role } from '@prisma/client';
import { Observable } from 'rxjs';
import { ROLES_KEY } from './role.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector){}
  canActivate(
    context: ExecutionContext,
  ): boolean {

    const requiredRole  = this.reflector.getAllAndOverride<Role[]> (ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if(!requiredRole){
      return true;
    }


    const {user} = context.switchToHttp().getRequest();
    return requiredRole.some((role) => user.role?.includes(role))
    // is there admin? 

    // is ther manager?

    // is there contributor?
    return true;
  }
}
