import { prisma } from "@/lib/prisma";

export async function checkVerified(user: any) {
    const User = await prisma.user.findUnique({
        where: { id: user.id },
    });

    return User?.reviewed;
}