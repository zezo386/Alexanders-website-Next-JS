import { useState } from "react";

export default function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        try{
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                    {
                        email,
                        password
                    }),
            })
    
            const data = await res.json();
    
            if(data.error){
                setError(data.error);
            }
        }
        catch(e){
            setError("an error has occured");
            console.log(e);
        }
        

    }

    return (
        <form className="flex flex-col gap-4 w-full max-w-sm" onSubmit={handleSubmit}>
            <label className="text-3xl font-bold text-gray-800" htmlFor="email">
                Email
            </label>
            <input className="text-xl border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="email" id="email" placeholder="Enter your Email here" value={email} onChange={(e)=> setEmail(e.target.value)} autoComplete="email" />
            
            <label className="text-3xl font-bold text-gray-800" htmlFor="password">
                Password
            </label>
            <input className="text-xl border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="password" id="password" placeholder="Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)} autoComplete="password" />
            <p className="text-red-500 text-lg">{error}</p>
            <button className="bg-[#25405b] text-white text-2xl font-bold py-3 px-5 rounded-lg hover:bg-[#1e3246] transition-colors" type="submit">Login</button>
        </form>
    )
}