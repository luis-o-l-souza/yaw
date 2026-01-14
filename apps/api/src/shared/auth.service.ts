import { ForbiddenException, Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { LoginDTO } from "./auth.interface";
import { JwtService } from "@nestjs/jwt";
import { PrismaService } from "src/prisma/prisma.service";
const salt = 10;

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService, private jwtService: JwtService){}
    
    private async getTokens(userId: string, email: string) {
        const [at, rt] = await Promise.all([
            this.jwtService.signAsync(
                { sub: userId, email },
                { expiresIn: '15m', secret: process.env.AT_SECRET }
            ),
            this.jwtService.signAsync(
               { sub: userId, email } ,
               { expiresIn: '7d', secret: process.env.RT_SECRET }
            )
        ])
        
        return { access_token: at, refresh_token: rt };
    }

    async login(payload: LoginDTO) {
        const user = await this.prisma.user.findUnique({ where: { email: payload.email} });

        if (!user) {
            throw new NotFoundException(`Access Denied`);
        }
        

       if (await bcrypt.compare(payload.password, user.passwordHash)) {
            const tokens = await this.getTokens(user.id, user.email);
            await this.updateRtHash(user.id, tokens.refresh_token)           
            return { tokens, user: { id: user.id, email: user.email, name: user.name }}
       }

       throw new UnauthorizedException("Access Denied")
    }

    private hashToken(token: string) {
        return crypto.createHash('sha256').update(token).digest('hex');
    }

    async updateRtHash(id: string, rt: string) {
        const hashedRt = await bcrypt.hash(this.hashToken(rt), salt);

        await this.prisma.user.update({
            where: { id },
            data: {
                hashedRt
            }
        });
    }

    async refreshTokens(id: string, rt: string) {
        const user = await this.prisma.user.findUnique({ where: { id }});

        if (!user || !user.hashedRt) throw new ForbiddenException('Access Denied');

        const rtMatches = await bcrypt.compare(rt, user.hashedRt);

        if (!rtMatches) throw new ForbiddenException('Access Denied');

        const tokens = await this.getTokens(user.id, user.email);
        await this.updateRtHash(user.id, tokens.refresh_token);
        return tokens;
    }
}