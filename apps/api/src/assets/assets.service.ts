import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAssetDTO } from './assets.interface';

@Injectable()
export class AssetsService {

    constructor(private prisma: PrismaService){}

    async createAsset({ fileName, fileType, size, ownerId, pageId }: CreateAssetDTO){
        const s3Key = 'fakeS3Key';
        return this.prisma.asset.create({
            data: {
                fileName,
                fileType,
                size,
                ownerId,
                pageId,
                s3Key
            } 
        })
    }
    

    async getAssets() {
        return this.prisma.asset.findMany();
    }
    

}
