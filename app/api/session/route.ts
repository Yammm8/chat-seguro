import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcryptjs";
import { error, timeLog } from "console";
import { randomUUID, UUID } from "crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const body = await request.json();
    const {username, password} = body;

    try{
        if(!username || !password){
            return NextResponse.json({error: "Faltan campos"}, {status: 500});
        }
        
        const user = await prisma.user.findFirst({
            where: {
                username,
            }
        });

        if(!user){
            return NextResponse.json({error: "Usuario no encontrado"}, {status: 500});
        }

        const isMatch = await bcrypt.compare(password, user.hashedPassword)

        if(!isMatch){
            return NextResponse.json({error: "Credenciales incorrectas"}, {status: 500})
        }

        const token = randomUUID();
        const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);
        const session = await prisma.session.create({
            data: {
                userId: user.id,
                token,
                expiresAt
            }
        });

        return NextResponse.json({token, user: {id: user.id, publicKeyDH: user.publicKeyDH}}, {status: 201});
    }
    catch(err){
        return NextResponse.json({error: "Error al autenticar"}, {status: 500});
    }
}