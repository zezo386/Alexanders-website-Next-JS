import { prisma } from "@/lib/prisma";
import QRCode from "qrcode";

export async function checkVerified(user: any) {
    const User = await prisma.user.findUnique({
        where: { id: user.id },
    });

    return User?.reviewed;
}

export async function getRole(user: any) {
    const full_user = await prisma.user.findUnique({
        where: { id: user.id},
    });

    if (!full_user) return null;

    return full_user.role;
}

export async function generateQRCode(user: any) {
    const id = user.id;

    try {
        return await QRCode.toDataURL(id, {
            errorCorrectionLevel: "H",
            type: "image/png",
        })
    }
    catch(e){
        console.error(e);
        return null;
    }
}