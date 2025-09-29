import { Exclude, Expose } from "class-transformer";

export class UserResponseDto {

    id: number;

    name: string;

    @Exclude()
    password: string;
    
}
