import { HttpException, HttpStatus } from "@nestjs/common";

export class UserExist extends HttpException{
    constructor(name: string){
        super(`El usuario ${name} ya existe en el sistema.`, HttpStatus.CONFLICT);
    }
}