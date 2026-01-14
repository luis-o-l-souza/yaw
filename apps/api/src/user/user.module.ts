import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { PrismaModule } from 'src/prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { AtStrategy } from 'src/shared/strategies/at.strategy';

@Module({
  imports: [PrismaModule, PassportModule],
  providers: [UserService, AtStrategy],
  controllers: [UserController]
})
export class UserModule {}
