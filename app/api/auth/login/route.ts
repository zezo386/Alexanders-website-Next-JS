"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { z } from "zod";
import { NextResponse } from "next/server";

const LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

export async function POST(req: Request) {
    let body: unknown;
    try {
        body = await req.json();
    } catch (error) {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const result = LoginSchema.safeParse(body);
    if (!result.success) {
        return NextResponse.json({ error: "Invalid input" }, { status: 400 });
    }

    const { email, password } = result.data;

    const response = await signIn("credentials", {
        redirect: false,
        email,
        password,
    });

    if (response?.error) {
        return NextResponse.json({ error: response.error }, { status: 401 });
    }

    return NextResponse.json({ message: "Login successful" }, { status: 200 });
}