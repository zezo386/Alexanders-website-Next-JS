"use server";

import { prisma } from "@/lib/prisma";
import { NextResponse, NextRequest } from "next/server";
import z from "zod";

const newEventSchema = z.object({
    name: z.string(),
    date: z.string(),
    adminId: z.string()
})

export async function GET(){
    const events = await prisma.event.findMany();

    return NextResponse.json(events);
}

export async function POST(req: NextRequest){
    let body: unknown;
    try {
        body = await req.json();
    }
    catch(e){
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const parsedBody = await newEventSchema.safeParse(body);

    if (!parsedBody.success) {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
    }

    const user = await prisma.user.findFirst({
        where: {id: parsedBody.data.adminId}
    });

    if (!user){
        return NextResponse.json({ error: "user not found" }, {status: 401});
    }

    if (user?.role != "admin"){
        return NextResponse.json({ error: "only admins can add events"}, { status: 403 });
    }

    const event = await prisma.event.findFirst({
        where: {name: parsedBody.data.name}
    });

    if (event){
        return NextResponse.json({ error: "an event with the same name already exists"}, {status: 409});
    }

    await prisma.event.create({
        data: {
            name: parsedBody.data.name,
            date: new Date(parsedBody.data.date).toISOString()
        }
    });

    return NextResponse.json({ message: "event created sucessfully" }, { status: 201 });
}