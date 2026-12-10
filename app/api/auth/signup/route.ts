"use server";

import { z } from "zod";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

const SignupSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
    college: z.string().min(1),
    academic_year: z.int().min(1).max(5),
    national_ID: z.string().min(14).max(14),
    whatsapp_number: z.string().min(10).max(15),
    department: z.string().min(1),
})

const OauthedSignupSchema = z.object({
    name: z.string().min(1),
    email: z.string().email(),
    college: z.string().min(1),
    academic_year: z.int().min(1).max(5),
    national_ID: z.string().min(14).max(14),
    whatsapp_number: z.string().min(10).max(15),
    department: z.string().min(1),
})

export async function POST(req: Request) {
    let body: unknown;
    try{
        body = await req.json();
    }
    catch(e){
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const result = SignupSchema.safeParse(body);

    if(!result.success){
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    let { name, email, password, college, academic_year, national_ID, whatsapp_number, department } = result.data;

    const existingUser = await prisma.user.findUnique({
        where: { email},
    });

    if (existingUser) {
        if (existingUser.reviewed || !existingUser.oauthed){
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
        else if (existingUser.oauthed){

        }
    }

    password = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password,
            college,
            academic_year,
            national_ID,
            whatsapp_number,
            department,
            oauthed: false,
        }
    })

    try{
        return NextResponse.json({ message: "User created successfully", user }, { status: 201 });
    }
    finally {
        redirect("/dashboard");
    }
}

export async function PATCH(req: Request){
    let body: unknown;
    try{
        body = await req.json();
    }
    catch(e){
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const result = OauthedSignupSchema.safeParse(body);

    if(!result.success){
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }


    const { name, email, college, academic_year, national_ID, whatsapp_number, department } = result.data;

    const existingUser = await prisma.user.findUnique({
        where: { email , reviewed: false},
    });

    if (!existingUser) {
        return NextResponse.json({ error: "User does not exist" }, { status: 400 });
    }

    if (!existingUser.oauthed) {
        return NextResponse.json({ error: "User is not oauthed" }, { status: 400 });
    }

    const user = await prisma.user.update({
        where: { email },
        data: {
            name,
            college,
            academic_year,
            national_ID,
            whatsapp_number,
            department,
        }
    })

    try{
        return NextResponse.json({ message: "User updated successfully", user }, { status: 200 });
    }
    finally {
        redirect("/dashboard");
    }
}