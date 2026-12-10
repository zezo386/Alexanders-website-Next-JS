"use client";
import { useState } from "react";

export default function SignupForm({oauthed} : {oauthed: boolean}) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [repassword, setRepassword] = useState("");
    const [college, setCollege] = useState("");
    const [academicYear, setAcademicYear] = useState(1);
    const [nationalID, setNationalID] = useState("");
    const [whatsappNumber, setWhatsappNumber] = useState("");
    const [department, setDepartment] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        if (oauthed && !email) {
            setError("Email is required");
            return;
        }

        if (!oauthed){
            if (password !== repassword) {
                setError("Passwords do not match");
                return;
            }
    
            if (!name || !email || !password || !college || !academicYear || !nationalID || !whatsappNumber || !department) {
                setError("Please fill in all fields");
                return;
            }
    
            if (nationalID.length !== 14) {
                setError("National ID must be 14 digits");
                return;
            }
    
            if (!/^\d+$/.test(nationalID)) {
                setError("National ID must contain only digits");
                return;
            }
    
            if (!/^\d+$/.test(whatsappNumber)) {
                setError("WhatsApp number must contain only digits");
                return;
            }
    
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    college,
                    academic_year: academicYear,
                    national_ID: nationalID,
                    whatsapp_number: whatsappNumber,
                    department
                }),
            })
    
            const data = await res.json();
    
            if (data.error) {
                setError(data.error);
            }
        }

        else {
            if (!name || !college || !academicYear || !nationalID || !whatsappNumber || !department) {
                setError("Please fill in all fields");
                return;
            }
    
            if (nationalID.length !== 14) {
                setError("National ID must be 14 digits");
                return;
            }
    
            if (!/^\d+$/.test(nationalID)) {
                setError("National ID must contain only digits");
                return;
            }
    
            if (!/^\d+$/.test(whatsappNumber)) {
                setError("WhatsApp number must contain only digits");
                return;
            }
    
            const res = await fetch("/api/auth/signup", {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    college,
                    academic_year: academicYear,
                    national_ID: nationalID,
                    whatsapp_number: whatsappNumber,
                    department
                }),
            })
    
            const data = await res.json();
    
            if (data.error) {
                setError(data.error);
            }
        }

       
    }

    return (
        <form method="POST" onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm overflow-y-auto">
            
            <label className="text-xl font-bold text-gray-800" htmlFor="name">
                Name
            </label>
            <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="text" id="name" placeholder="Enter your name here" value={name} onChange={(e)=> setName(e.target.value)} autoComplete="name" />
            
            <label className="text-xl font-bold text-gray-800" htmlFor="email">
                Email
            </label>
            <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="email" id="email" placeholder="Enter your Email here" value={email} onChange={(e)=> setEmail(e.target.value)} autoComplete="email" />
                
            {!oauthed ? (
                <div className="flex flex-col gap-4 w-full max-w-sm">
                    <label className="text-xl font-bold text-gray-800" htmlFor="password">
                        Password
                    </label>
                    <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="password" id="password" placeholder="Enter your password" value={password} onChange={(e)=> setPassword(e.target.value)} autoComplete="password" />
                    
                    <label className="text-xl font-bold text-gray-800" htmlFor="Repassword">
                        Re-enter Password
                    </label>
                    <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="password" id="Repassword" placeholder="Re-enter your password" value={repassword} onChange={(e)=> setRepassword(e.target.value)} autoComplete="password" />
                    
                </div>
                 ): (<div></div>)
                }
            
            
            
            
            <label className="text-xl font-bold text-gray-800" htmlFor="college">
                College
            </label>
            <select id="college" className="text-l border-b-2 border-[#25405b] px-5 py-5" onChange={(e)=>setCollege(e.target.value)}>
                <option value="">Choose your college</option>
                <option value="Tourism & Hotels">Fauclty of Tourism & Hotels</option>
                <option value="Science">Fauclty of Science</option>
                <option value="Agriculture">Fauclty of Agriculture</option>
                <option value="Engineering">Fauclty of Engineering</option>
                <option value="Medicine">Fauclty of Medicine</option>
                <option value="Pharmacy">Faculty of Pharmacy</option>
                <option value="Dentistry">Fauclty of Dentistry</option>
                <option value="Veterinary Medicine">Fauclty of Veterinary Medicine</option>
                <option value="Nursing">Fauclty of Nursing</option>
                <option value="Computing & Data Science">Fauclty of Computing & Data Science</option>
                <option value="Art">Fauclty of Art</option>
                <option value="Commerce & Business">Fauclty of Commerce & Business</option>
                <option value="Law">Fauclty of Law</option>
                <option value="Education">Fauclty of Education</option>
                <option value="Specific Education">Fauclty of Specific Education</option>
                <option value="Early Childhood Education">Fauclty of Early Childhood Education</option>
                <option value="Fine Arts">Fauclty of Fine Arts</option>
                <option value="Physical Education (Boys)">Fauclty of Physical Education (Boys)</option>
                <option value="Physical Education (Girls)">Fauclty of Physical Education (Girls)</option>
                <option value="Economic Studies & Political Science">Fauclty of Economic Studies & Political Science</option>
            </select>

            <label className="text-xl font-bold text-gray-800" htmlFor="academicYear">
                Academic Year
            </label>
            <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="number" min={1} max={5} id="academicYear" placeholder="Enter your academic year here" value={academicYear} onChange={(e)=> setAcademicYear(Number(e.target.value))} autoComplete="academicYear" />

            <label className="text-xl font-bold text-gray-800" htmlFor="nationalID">
                National ID
            </label>
            <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="text" id="nationalID" placeholder="Enter your national ID here" minLength={14} maxLength={14} value={nationalID} onChange={(e)=> setNationalID(e.target.value)} autoComplete="nationalID" />

            <label className="text-xl font-bold text-gray-800" htmlFor="whatsappNumber">
                WhatsApp Number
            </label>
            <input className="text-l border-b-2 border-[#25405b] placeholder:text-gray-300 px-5 py-5" type="text" id="whatsappNumber" placeholder="Enter your WhatsApp number here" value={whatsappNumber} onChange={(e)=> setWhatsappNumber(e.target.value)} autoComplete="whatsappNumber" />

            <label className="text-xl font-bold text-gray-800" htmlFor="department">
                Department
            </label>
            <select id="department" className="text-l border-b-2 border-[#25405b] px-5 py-5" onChange={(e)=>setDepartment(e.target.value)}>
                <option value="">Choose your department</option>
                <option value="OC">OC</option>
                <option value="Media">Media</option>
                <option value="HR">HR</option>
                <option value="PR">PR</option>
                <option value="Programming">Programming</option>
                <option value="Art">Art</option>
            </select>

            <p className="text-red-500 text-lg">{error}</p>
            <button className="bg-[#25405b] text-white text-2l font-bold py-3 px-5 rounded-lg hover:bg-[#1e3246] transition-colors" type="submit">Sign Up</button>

        </form>
    )
}