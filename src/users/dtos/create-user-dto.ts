import { IsString, Matches, MinLength } from "class-validator";

export class CreateUserDto {
    @IsString()
    @MinLength(3)
    @Matches(/\S/) 
    name: string;

    @IsString()
    @MinLength(8)
    @Matches(/^\S*$/)
    password: string;
}
