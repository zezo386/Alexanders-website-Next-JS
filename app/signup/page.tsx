import SignupForm from "./_components/SignUpForm";
import Image from "next/image";
import { oauth_check } from "./action";
import { auth } from "@/auth";

export default async function signupPage(){

    const session = await auth();

    const user = session?.user;

    const user_oauthed = await oauth_check(user?.id ?? "")

    return (
        <div className="flex w-full h-full">
            <div className="relative pt-10 w-1/3 border-r-5 border-blue-400">
                <div className="w-full relative h-full">
                    <Image src="/Alexander the great.webp" alt="an image of alexander the great" fill className="object-contain inset-0"></Image>
                </div>
            </div>
            <div className="flex flex-col flex-1 gap-10 items-center justify-center bg-gradient-to-r from-[#4194e6] to-[#82b1e1] py-10">
                <h1 className="text-4xl">Sign Up</h1>
                <SignupForm oauthed={user_oauthed}/>
                <p className="text-lg text-gray-700">Already have an account? <a href="/login" className="text-blue-500 hover:underline">Log in</a></p>
            </div>
        </div>
    )
}