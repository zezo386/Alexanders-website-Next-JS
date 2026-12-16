import { prisma } from "@/lib/prisma"
import QRCode from "qrcode";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const { id } = await params;
    
    const user = await prisma.user.findUnique({
        where: { id },
    });

    if (!user){
        return null;
    }

    try {
        return await QRCode.toDataURL(
        id,
        {
            errorCorrectionLevel: "H",
            type: "image/png",
        })
    }
    catch(e){
        console.error(e);
        return null;
    }
}

export async function POST({ userId, eventId }: { userId: string, eventId: number }){
    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    if(!user){
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    prisma.attend.create({
        data: {
            userId,
            eventId,
            time: new Date()
        }
    });

    return NextResponse.json({ message: "Attendance recorded" }, { status: 200 });
}