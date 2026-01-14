import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { Request } from "express";
import { Strategy } from "passport-jwt";
import { JwtPayload } from "../types/jwt-payload.type";

@Injectable()
export class RtStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
    constructor(){
        super({
            jwtFromRequest: (req: Request) => {
                return req?.cookies?.['refresh_token']
            },
            secretOrKey: process.env.RT_SECRET as string,
            passReqToCallback: true,
        })
    }
    

    validate(req: Request, payload: JwtPayload){
        const refreshToken = req.cookies['refresh_token'];
        return {
            ...payload,
            refreshToken
        }
    }
}