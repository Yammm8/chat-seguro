import { prisma } from "@/app/lib/prisma";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
    const { username, password } = await request.json();

    const user = await prisma.user.findFirst({ where: { username } });
    if (!user) {
        return NextResponse.json({ error: "Usuario no encontrado" }, { status: 404 });
    }

    const isMatch = await bcrypt.compare(password, user.hashedPassword);
    if (!isMatch) {
        return NextResponse.json({ error: "Credenciales incorrectas" }, { status: 401 });
    }

    const token = randomUUID();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24);

    await prisma.session.create({
        data: { userId: user.id, token, expiresAt }
    });

    const res = NextResponse.json({ user: { id: user.id, publicKeyDH: user.publicKeyDH}},{ status: 200 });

    res.cookies.set({
        name: "token",
        value: token,
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/",
        expires: expiresAt
    });

    return res;
}
