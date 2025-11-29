import { prisma } from "./prisma";

export async function authenticate(request: Request) {
    const authHeader = request.headers.get("authorization");

    if(!authHeader) return null;

    const token = authHeader.replace("Bearer ", "");

    const session = await prisma.session.findUnique({
        where:{
            token,
        },
        include:{
            user: true,
        }
    });

    if(!session) return null;
    if(session.expiresAt < new Date()) return null;

    return session.userId;
}