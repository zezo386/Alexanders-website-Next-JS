"use client";

import LoginForm from "./_components/LoginForm"
import SignInButton from "./_components/SignInButton";
import Image from "next/image";

export default function LoginPage() {
    return (
        <div className="flex w-full h-full overflow-hidden">
            <div className="pt-10 w-1/2 relative border-r-5 border-blue-400">
                <div className="w-full relative h-full">
                    <Image src="/Alexander the great.webp" alt="an image of alexander the great" fill className="object-contain inset-0"></Image>
                </div>
            </div>
            
            <div
                className="flex flex-col flex-1 gap-10 items-center justify-center bg-gradient-to-r from-[#4194e6] to-[#82b1e1] py-10"
            >
                <h1 className="text-4xl">Login</h1>
                <LoginForm />
                <p className="text-lg text-gray-700">Don't have an account? <a href="/signup" className="text-blue-500 hover:underline">Sign up</a></p>
                <div className="border-t-5 border-blue-400 h-full flex flex-col gap-10 pt-10 w-full items-center">
                    <div>
                        <SignInButton provider="google" />
                    </div>
                    <div>
                        <SignInButton provider="github" />
                    </div>
                    
                </div>
            </div>
        </div>
        
    )
}
