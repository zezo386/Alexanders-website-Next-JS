"use server";

import { prisma } from "@/lib/prisma";

export async function oauth_check(user_id: string) {
    const user = await prisma.user.findUnique({
        where: { id: user_id },
    });

    if (!user) {
        return false;
    }
    if (user.oauthed) {
        return true;
    }

    return false;

}