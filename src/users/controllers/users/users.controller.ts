import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { UsersService } from 'src/users/services/users/users.service';

@Controller('users')
export class UsersController {

    constructor(private readonly userService: UsersService){}

    @Get()
    showUsers() {
        return this.userService.getUsers()
    }

    @Post()
    addUser(@Body() body: {name:string}){
        return this.userService.createUser(body.name)
    }

    @Put('/:id')
    putUser(@Param('id') id:string, @Body() body: {name:string}){
        return this.userService.updateUser(id, body.name);
    }

    @Delete('/:id')
    deleteUser(@Param('id') id:string){
        return this.userService.deleteUser(id);
    }

}
