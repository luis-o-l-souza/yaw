import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDTO, UpdateUserDTO } from './user.interface';
import * as bcrypt from 'bcrypt';
const saltOrRounds = 10;

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService){}

    async createUser({ name, email, password }: CreateUserDTO){
        const passwordHash = await bcrypt.hash(password, saltOrRounds);

        return this.prisma.user.create({
            data: {
                name,
                email,
                passwordHash
            }
        })
        .catch((error) => {
            throw new InternalServerErrorException("Unable to create user");
        })
    }
    
    async updateUser(id: string, user: UpdateUserDTO){
        try {
            return this.prisma.user.update({
                where: { id },
                data: user,
            })
        } catch(error) {
            throw new NotFoundException(`User not found for id: ${id}`)
        }
    }
    
    async getUsers(){
        return this.prisma.user.findMany();
    }
    
    async getUserByEmail(email: string){
        return this.prisma.user.findUnique({
            where: { email }
        })
    }
}
