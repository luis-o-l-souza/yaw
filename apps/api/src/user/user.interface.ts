import { IsArray, IsBoolean, IsObject, IsOptional, isString, IsString } from "class-validator";

export class UpdateUserDTO{
    @IsOptional()
    @IsString()
    email?: string;

    @IsOptional()
    @IsString()
    name?: string;
}

export class CreateUserDTO {
    @IsString()
    email: string;

    @IsString()
    name: string;

    @IsString()
    password: string;
}