import { authenticate } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { error } from "console";
import { NextResponse } from "next/server";

export async function POST(request: Request, context : {params : Promise<{id : string}>})
{
    try{
        const { text } = await request.json();
        const { id : conversationId} = await context.params;
        const senderId = await authenticate(request);

        if(!senderId){
            return NextResponse.json({error: "No autorizado"}, {status: 401});
        }

        if(!text){
            return NextResponse.json({error: "Faltan campos"}, {status: 400 });
        }

        const user = await prisma.conversationMember.findFirst({
            where: {
                conversationId,
                userId: senderId,
            },
        })
        if(!user){
            return NextResponse.json({ error: "El usuario no pertenece a la conversación"}, {status: 403});
        }

        const cipherText = text;
        const message = await prisma.message.create({
                data: {
                    cipherText,
                    senderId,
                    conversationId,
                    iv: "lol"
                }
            });
        return NextResponse.json(message, {status: 201});
    }
    catch(error){
        return NextResponse.json({error: "Error al crear el mensaje"}, {status: 500});
    }
}

export async function GET(_ : Request, context : {params: Promise<{id : string}>}){
    try{
        const { id } = await context.params;
        const messages = await prisma.message.findMany({
            where: {conversationId : id},
            orderBy: { sentAt: "asc" },
        })
        return NextResponse.json( messages, {status: 201})
    }catch(error){
        return NextResponse.json({error: "Error al recuperar los mensajes"}, {status: 500});
    }
}