import { IsNumber, IsString } from "class-validator";

export class CreateAssetDTO {
    @IsString()
    fileName: string;

    @IsString()
    fileType: string;

    @IsNumber()
    size: number;

    @IsString()
    ownerId: string;

    @IsString()
    pageId: string;
}