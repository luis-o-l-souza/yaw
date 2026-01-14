import { Body, Controller, Get, Post } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDTO } from './assets.interface';

@Controller('assets')
export class AssetsController {
    constructor(private readonly assetService: AssetsService){}

    @Get()
    getMany(){
        return this.assetService.getAssets();
    }

    @Post()
    create(@Body() payload: CreateAssetDTO ){
        return this.assetService.createAsset(payload);
    }
    
}
