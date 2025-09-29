import { Controller, Get, Post, Body, Put, Param, Delete, UsePipes, ValidationPipe } from '@nestjs/common';
import { UsersService } from 'src/users/services/users/users.service';
import { CreateUserDto } from 'src/users/dtos/create-user-dto';
import { UserResponseDto } from 'src/users/dtos/user-response-dto';
import { UsersApplicationBaseResponse } from 'src/users/dtos/base-response-dto';

@Controller('users')
export class UsersController {

    constructor(private readonly userService: UsersService){}

    @Get()
    showUsers(): UsersApplicationBaseResponse<UserResponseDto[]>{
        const users = this.userService.getUsers();
        return {
            statusCode: 200,
            message: 'Usuarios obtenidos correctamente',
            data: users
        };
    }

    @Post()
    @UsePipes(new ValidationPipe())
    addUser(@Body() createUserDto: CreateUserDto): UsersApplicationBaseResponse<UserResponseDto>{

        const user = this.userService.createUser(createUserDto)

        return {
            statusCode: 201,
            message: 'Usuario creado correctamente',
            data: user
        };
    }

    @Put('/:id')
    putUser(@Param('id') id:string, @Body() body: {password:string}): UsersApplicationBaseResponse<UserResponseDto>{

        const user = this.userService.updateUser(id, body.password);

        return {
            statusCode: 200,
            message: 'Usuario actualizado correctamente',
            data: user
        };
    }

    @Delete('/:id')
    deleteUser(@Param('id') id:string): UsersApplicationBaseResponse<UserResponseDto>{

        const user = this.userService.deleteUser(id);

        return {
            statusCode: 200,
            message: 'Usuario eliminado correctamente',
            data: user
        };
    }

}
