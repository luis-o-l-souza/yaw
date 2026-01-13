import { isBoolean, IsOptional, IsString, IsBoolean, IsObject } from "class-validator";

export interface CanvasElement {
    id: string;
    type: 'text' | 'image' | 'file';
    x: number;
    y: number;
    width: number;
    height: number;
    properties: {
        content?: string;
        url?: string;
        styles: {
            fontSize?: number;
            color?: string;
            borderColor?: string;
            backgroundColor?: string;
            borderRadius?: number;
            borderWidth?: number;
        }
    }
    zIndex: number;
}

export interface CanvasState {
    version: number;
    elements: CanvasElement[];
    canvasSettings: {
        backgroundColor: string;
        height: number;
        width: number;
    }
}

export class UpdatePageDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsObject()
    content?: any;

    @IsOptional()
    @IsBoolean()
    published?: false
}