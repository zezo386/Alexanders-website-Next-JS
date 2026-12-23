"use server";

import { prisma } from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";
import z from "zod";

const AttendanceSchema = z.object({
    userId: z.string().min(1),
    eventId: z.int()
});

export async function POST(req: NextRequest) {
    let body: unknown;
    try {
        body = await req.json();
    }
    catch(e){
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsedBody = await AttendanceSchema.safeParse(body);

    if (!parsedBody.success) {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
        where: { id: parsedBody.data.userId },
    });

    if (!user){
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const event = await prisma.event.findUnique({
        where: { id: parsedBody.data.eventId },
    });

    if (!event) {
        return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }

    const existingAttendance = await prisma.attend.findFirst({
        where: {
            userId: parsedBody.data.userId,
            eventId: parsedBody.data.eventId,
            enterTime: {
                gte: new Date(),
                lt: new Date(new Date().getTime() + 60*60*1000/2)
            },
        },
    });

    if (existingAttendance) {
        return NextResponse.json({ error: "Attendance already recorded for this user and event within the last 30 minutes" }, { status: 400 });
    }

    const leaving = await prisma.attend.findFirst({
        where: {
            userId: parsedBody.data.userId,
            eventId: parsedBody.data.eventId,
        },
    });

    if (leaving) {
        await prisma.attend.update({
            where: { id: leaving.id },
            data: { leaveTime: new Date() },
        })

        return NextResponse.json({ message: `Leave time recorded successfully for user ${user.name}` }, { status: 200 });
    }

    await prisma.attend.create({
    data: {
            userId: user.id as string,
            eventId: event.id,
            enterTime: new Date(),
        },
    })

    return NextResponse.json({ message: `Attendance recorded successfully for user ${user.name}` }, { status: 200 });
}

export async function GET(req: NextRequest){
    const users = await prisma.user.findMany();
    const events = await prisma.event.findMany();
    var eventNames = [];

    for (let event of events){
        eventNames.push(event.name);
    }

    var result = [["user",...eventNames]];

    for (let user of users){
        var row = [user.name!];
        for (let event of events){
            let attended = await prisma.attend.findFirst({
                where: { userId: user.id, eventId: event.id}
            });
            row.push(attended? "x":" ");
        }
        result.push(row);
    }

    return NextResponse.json({attendance: result}, {status: 200});
}