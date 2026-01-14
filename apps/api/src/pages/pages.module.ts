import { Module } from "@nestjs/common";
import { PagesController } from "./pages.controller";
import { PrismaModule } from "src/prisma/prisma.module";
import { PagesService } from "./pages.service";

@Module(
{  
    imports: [PrismaModule],
    controllers: [PagesController],
    providers: [PagesService]
}, 
)
export class PagesModule {}