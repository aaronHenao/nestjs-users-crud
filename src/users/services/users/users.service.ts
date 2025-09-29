import { Injectable, NotFoundException} from '@nestjs/common';
import { User } from 'src/users/interfaces/user/user';
import { CreateUserDto } from 'src/users/dtos/create-user-dto';
import { plainToClass } from 'class-transformer';
import { UserResponseDto } from 'src/users/dtos/user-response-dto';
import { UserExist } from 'src/users/exceptions/user-exists';
import { NotFoundError } from 'rxjs';

@Injectable()
export class UsersService {
    users: User[] = [];
    nextId = 1;

    getUsers(): UserResponseDto[]{

        return this.users.map(user => plainToClass(UserResponseDto, user));
    }

    createUser(createUserDto: CreateUserDto): UserResponseDto{

        const userExist = this.users.find(user => user.name === createUserDto.name);

        if(userExist){
            throw new UserExist(createUserDto.name);
        }

        const newUser : User = {
            id: this.nextId++,
            name: createUserDto.name,
            password: createUserDto.password,
        };
        this.users.push(newUser);
        return plainToClass(UserResponseDto, newUser);
    }

    updateUser(id:string, password:string){
        const idNumber = Number(id);
        const userIndex = this.users.findIndex(user => user.id === idNumber);

        if(userIndex === -1){
            throw new NotFoundException('Usuario no encontrado')
        }
        
        this.users[userIndex].password = password;
        return plainToClass(UserResponseDto, this.users[userIndex]);
    }

    deleteUser(id:string){
        const idNumber = Number(id);
        const userIndex = this.users.findIndex(user => user.id === idNumber);

        if(userIndex === -1){
            throw new NotFoundException(`El usuario con id ${id} no existe`)
        }
        
        const userDelete = plainToClass(UserResponseDto, this.users[userIndex])
        this.users.splice(userIndex, 1);
        return userDelete;
    }


}
