import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function GET() {
    try{
        const users = await prisma.user.findMany({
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
    const { username, password } = body;

    try{
        if( !username || !password){
            return NextResponse.json({error: "Faltan campos"}, {status: 500});
        }

        const nameUser = await prisma.user.findFirst({
            where: {
                username,
            },
        });

        if(nameUser){
            return NextResponse.json({error: "El usuario ya existe"}, {status: 500});
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);
    
        const user = await prisma.user.create({
            data : {
                username,
                hashedPassword,
            }
        });
        return NextResponse.json({id: user.id, username: user.username}, {status: 201});
    }
    catch(error){
        return NextResponse.json({error: "Error creando el usuario"}, {status: 500})
    }

}