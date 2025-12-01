"use server";
import { authenticate } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request){
    try{
        const {idUserB} = await request.json();
        const idUserA = await authenticate();
        if(!idUserA){
            return NextResponse.json({error: "Permiso denegado"}, {status: 401})
        }
        if(!idUserA || !idUserB){
            return NextResponse.json({error: "Faltan usuarios para crear el chat"}, {status: 400})
        }

        const conversation = await prisma.conversation.create({
            data:{
                members:{
                    create: [
                        {userId: idUserA},
                        {userId: idUserB}
                    ]
                }
            },
            include: {
                members:{
                    include:{
                        user: true,
                    }
                },
                messages: true
            }
        });
        
        return NextResponse.json(conversation, {status: 201});
    }
    catch(error){
        return NextResponse.json({error: "Error al crear el chat"},{status: 500})
    }
}

export async function GET(_request: Request){
    try{
        const userId = await authenticate();
        if(!userId){
            return NextResponse.json({error: "Permiso denegado"}, {status: 401})
        }
        const conversations = await prisma.conversation.findMany({
            where:{
                members:{
                    some:{
                        userId,
                    },
                }
            },
            include:{
                members:{
                    include:{
                        user: true,
                    }
                },
                messages: true,
            }
        });
        return NextResponse.json(conversations, {status : 200});
    }
    catch(error){
        return NextResponse.json({error: "Error al obtener las conversaciones"}, {status: 500})
    }
}