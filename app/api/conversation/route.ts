"use server";
import { authenticate } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const userId = await authenticate();
        if (!userId) {
        return NextResponse.json(
            { error: "No autenticado" },
            { status: 401 }
        );
        }

        const { idUserB } = await req.json();

        const existingConversation = await prisma.conversation.findFirst({
        where: {
            AND: [
            {
                members: {
                some: { userId: userId }
                }
            },
            {
                members: {
                some: { userId: idUserB }
                }
            }
            ]
        },
        include: {
            members: {
            include: {
                user: {
                select: {
                    id: true,
                    username: true,
                    publicKeyDH: true,
                    publicKeySign: true
                }
                }
            }
            },
            messages: true
        }
        });

        if (existingConversation) {
        return NextResponse.json({
            ...existingConversation,
            isExisting: true
        });
        }

        const newConversation = await prisma.conversation.create({
        data: {
            members: {
            create: [
                { userId: userId },
                { userId: idUserB }
            ]
            }
        },
        include: {
            members: {
            include: {
                user: {
                select: {
                    id: true,
                    username: true,
                    publicKeyDH: true,
                    publicKeySign: true
                }
                }
            }
            },
            messages: true
        }
        });

        return NextResponse.json(newConversation);

    } catch (error) {
        console.error("Error creando conversación:", error);
        return NextResponse.json(
        { error: "Error al crear conversación" },
        { status: 500 }
        );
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