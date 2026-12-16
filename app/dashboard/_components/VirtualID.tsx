"use client";

import { useRef } from "react";

export default function VirtualID({ user, role, qrcode }: { user: any, role: string, qrcode: string }) {
    const userIdRef = useRef<HTMLDivElement>(null);
    
    const handleDownloadPDF = async () => {
        if (!userIdRef.current) return;
    
        const html2pdf = (await import("html2pdf.js")).default;
    
        html2pdf().set({
            margin: 1,
            filename: `${user.name}_qrcode.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        }).from(userIdRef.current).save();
    };
    
    return (
        <div className="mx-0 my-auto" ref={userIdRef}>
            <div className="bg-[#006bd6] border-1-[#0c7ae7] rounded-[14px] shadow flex gap-2">
                <div className="flex ml-[10%] mr-[33%] items-center text-3xl">
                    <h2 className="mr-2">{user.name}</h2>
                    <span className={"inline-block rounded-full px-4 py-4 text-xl " + (role == "User"? "bg-green-500" : "bg-blue-700") }>{role}</span>
                </div>
                <div>
                    <img src={qrcode} alt="QR Code" />
                    <button
                        onClick={handleDownloadPDF}
                        className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        Download PDF
                    </button>
                </div>
            </div>
        </div>
    );
}