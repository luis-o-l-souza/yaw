import { Body, Controller, Get, Param, Patch, Post } from "@nestjs/common";
import { PagesService } from "../services/pages.service";
import { UpdatePageDto } from "../interfaces/canvas.interface";

@Controller('pages')
export class PagesController {
    constructor(private readonly pagesService: PagesService) {}

    tempUserId = 'replace';

    @Post()
    create(@Body('title') title: string) {
        return this.pagesService.createPage(this.tempUserId, title);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updatePageDto: UpdatePageDto) {
        return this.pagesService.updatePage(id, updatePageDto)
    }
    
    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.pagesService.getPageBySlug(slug);
    }
}