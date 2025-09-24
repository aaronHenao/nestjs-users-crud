import { Injectable} from '@nestjs/common';

@Injectable()
export class UsersService {
    users: {id: number, name: string}[] = [];
    nextId = 1;

    getUsers(){
        return this.users
    }

    createUser(name: string){
        const newUser = {
            id: this.nextId++,
            name: name
        };
        this.users.push(newUser);
        return newUser;
    }

    updateUser(id:string, name:string){
        const idNumber = Number(id);
        const userIndex = this.users.findIndex(user => user.id === idNumber);

        if(userIndex !== -1){
            this.users[userIndex].name = name;
            return this.users[userIndex];
        } else{
            return "El usuario no existe"
        }
    }

    deleteUser(id:string){
        const idNumber = Number(id);
        const userIndex = this.users.findIndex(user => user.id === idNumber);

        if(userIndex !== -1){
            this.users.splice(userIndex, 1);
            return "Usuario eliminado"
        } else{
            return "El usuario no existe"
        }

    }


}
