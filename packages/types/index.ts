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
            color?: string;
            backgroundColor?: string;
            borderRadius?: number;
            borderWidth?: number;
        }
    }
    zIndex: number;
}