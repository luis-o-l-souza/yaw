import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDTO, UpdateUserDTO } from './user.interface';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService){}

    @Get()
    getMany(){
        return this.userService.getUsers();
    }

    @Post()
    create(@Body() payload: CreateUserDTO){
        return this.userService.createUser(payload);
    }
    
    @Patch()
    update(@Param('id') id: string, @Body() payload: UpdateUserDTO){
       return this.userService.updateUser(id, payload); 
    }
}
