import { Module } from "@nestjs/common";
import { PagesController } from "./controllers/pages.controller";
import { PrismaModule } from "src/prisma/prisma.module";
import { PagesService } from "./services/pages.service";

@Module(
{  
    imports: [PrismaModule],
    controllers: [PagesController],
    providers: [PagesService]
}, 
)
export class PagesModule {}