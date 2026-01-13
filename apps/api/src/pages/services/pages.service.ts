import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { UpdatePageDto } from "../interfaces/canvas.interface";

@Injectable()
export class PagesService {
    constructor(private prisma: PrismaService){}

    async createPage(authorId: string, title: string) {
        const slug = `${title.toLowerCase().replace(/ /g,'-')}-${Date.now()}`;

        return this.prisma.page.create({
            data: {
                title,
                slug,
                authorId,
                content: { elements: [], version: 1, canvasSettings: { backgroundColor: '#ffffff' }}
            }
        })
    }
    
    async updatePage(id: string, updatePageDto: UpdatePageDto) {
        try {
            return await this.prisma.page.update({
                where: { id },
                data: updatePageDto
            });
        } catch(error) {
            throw new NotFoundException(`Page with ID ${id} not found`)
        }
    }
    
    async getPageBySlug(slug: string) {
        const page = await this.prisma.page.findUnique({
           where: { slug },
           include: { author: { select: { name: true } }} 
        })
        
        if (!page) throw new NotFoundException('Page not found');
        return page;
    }
}