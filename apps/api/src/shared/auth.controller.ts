import { Body, Controller, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LoginDTO } from "./auth.interface";
import type { Response, Request } from 'express';
import { RtGuard } from "./guards/rt.guard";
import { AtGuard } from "./guards/at.guard";

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('login')
    @HttpCode(HttpStatus.OK)
    async login(@Body() payload: LoginDTO, @Res({ passthrough: true}) res: Response) {
       const { tokens, user } = await this.authService.login(payload);
       this.setCookies(res, tokens.refresh_token);
       return { user, access_token: tokens.access_token };
    }
   
    @UseGuards(RtGuard)
    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    async refresh(
        @Req() req: Request,
        @Res({ passthrough: true}) res: Response
    ) {
        const refreshToken = req.cookies['refresh_token'];

        const tokens = await this.authService.refreshTokens(req.user?.['sub'], refreshToken);
        this.setCookies(res, tokens.refresh_token);
        return { access_token: tokens.access_token }
        
    }
    
    
    private setCookies(res: Response, rt: string) {
        res.cookie('refresh_token', rt, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        })
    }
}