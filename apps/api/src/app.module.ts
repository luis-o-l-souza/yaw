import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PagesModule } from './pages/pages.module';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { AssetsModule } from './assets/assets.module';
import { AuthModule } from './shared/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    PrismaModule,
    PagesModule,
    UserModule,
    AssetsModule,
    AuthModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
