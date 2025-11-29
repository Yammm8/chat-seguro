import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request: Request){
    try{
        const {idUserA, idUserB} = await request.json();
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
                members: true,
            }
        });
        
        return NextResponse.json(conversation, {status: 201});
    }
    catch(error){
        return NextResponse.json({error: "Error al crear el chat"},{status: 500})
    }
}

export async function GET(){
    try{
        const conversations = await prisma.conversation.findMany();
        return NextResponse.json(conversations, {status : 201});
    }
    catch(error){
        return NextResponse.json({error: "Error al obtener las conversaciones"}, {status: 500})
    }
}