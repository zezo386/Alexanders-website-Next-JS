import { useState } from "react";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <form className="flex flex-col gap-4 w-full max-w-sm">
            <label className="text-3xl font-bold text-gray-800" htmlFor="email">
                Email
            </label>
            <input className="text-xl border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="email" id="email" placeholder="Enter your Email here" value={email} onChange={(e)=> setEmail(e.target.value)} autoComplete="email" />
            
            <label className="text-3xl font-bold text-gray-800" htmlFor="password">
                Password
            </label>
            <input className="text-xl border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="password" id="password" placeholder="Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)} autoComplete="password" />
        </form>
    )
}