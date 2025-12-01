"use server";
import { authenticate } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(_req : Request, context: {params: Promise<{id:string}>}) { 
    try{
        const idUser = await authenticate();
        const { id } = await context.params;
        if(!idUser){
            return NextResponse.json({error: "Denegado"}, {status: 401});
        }
        const user = await prisma.user.findUnique({
            where:{
                id,
            }
        });
        return NextResponse.json(user);
    }
    catch(error)
    {
        return NextResponse.json({error: "Error obteniendo usuario"}, {status: 500})
    }
}