import { Injectable } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from 'src/generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient  {
    constructor(){
        console.log("asda", process.env.TZ)
        const adapter = new PrismaPg({ connectionString: `${process.env.DATABASE_URL}`})
        super({
            adapter
        })
    }
}

