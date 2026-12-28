"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getUsers(){
    const users = await prisma.user.findMany(
        { where: { reviewed: true }}
    );

    return users;
}

export async function getEvents(){
    const events = await prisma.event.findMany();

    return events;
}

export async function deleteEvent(id: number){
    const event = await prisma.event.delete({
        where: {id}
    });

    revalidatePath("/dashboard/admin/")
}

export async function getPendingUsers(){
    const pendingUsers = await prisma.user.findMany({
        where: {
            reviewed: false,
            name: {
                not: null
            }
        },
        omit: {
            password: true,
        }
    });

    return pendingUsers;
}

export async function approveUser(id: string){
    const User = await prisma.user.findUnique({
        where: {id}
    });

    if (! User){
        return {error:"user not found"};
    };

    await prisma.user.update({
        where: {id},
        data: {
            reviewed: true
        }
    });

    revalidatePath("/dashboard/admin/");
}

export async function RejectUser(id: string){
    const user = await prisma.user.findUnique({
        where: {id}
    });

    if (!user){
        return {error: "user not found"};
    }

    await prisma.user.delete({
        where: {id}
    });

    revalidatePath("/dashboard/admin/");
}

export async function changeReviewDate(id: string, date: string|null){
    const user = await prisma.user.findUnique({
        where: {id}
    });

    if (!user){
        return {error: "user not found"};
    }

    if (date===null){
        return;
    }
    
    const reviewDate = new Date(date);


    await prisma.user.update({
        where: {id},
        data: {
            reviewDate
        }
    });

    revalidatePath("/dashboard/admin/");
}