"use server";
import { authenticate } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try{
        const token = req.cookies.get("token")?.value;
        const userId = await authenticate();
        if(!token){
            return NextResponse.json({error: "Usuario no autenticado"}, {status: 500});
        }

        const User = await prisma.session.findFirst({
            where: {
                token,
            },
        });

        const users = await prisma.user.findMany({
            where:{
                username: {not: User?.id}
            },
            select: {
                id: true,
                username: true,
                createdAt: true,
            }
        });
        return NextResponse.json(users);
    }
    catch(error)
    {
        return NextResponse.json({error: "Error obteniendo usuarios"}, {status: 500})
    }
}



export async function POST(request: Request) {
    const body = await request.json();
    const { username, password, publicKeyDH } = body;

    try{
        if( !username || !password || !publicKeyDH ){
            return NextResponse.json({error: "Faltan campos"}, {status: 500});
        }

        const nameUser = await prisma.user.findFirst({
            where: {
                username,
            },
        });

        if(nameUser){
            return NextResponse.json({error: "El usuario ya existe"}, {status: 409});
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const user = await prisma.user.create({
            data : {
                username,
                hashedPassword,
                publicKeyDH
            }
        });
        return NextResponse.json({id: user.id, username: user.username}, {status: 201});
    }
    catch(error){
        return NextResponse.json({error: "Error creando el usuario"}, {status: 500})
    }

}