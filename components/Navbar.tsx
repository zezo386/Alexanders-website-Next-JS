"use client";

import Link from "next/link";

export default function Navbar({links, loggedIn} : {links: {name: string , href: string}[], loggedIn: boolean}) {
    return (
        <nav className="w-full shrink-0 h-[120px] flex justify-between bg-gradient-to-r from-[#0f23fa] via-[#0f85fa] to-[#4fdbe8] px-10 py-10 border-b-3 border-blue-400">
          <div className="flex gap-8 items-center text-2xl">
            <Link href="/">Home</Link>
            <Link href="/dashboard">Dashboard</Link>
            {links.map((link) => (
                <Link key="{link.name}" href={link.href}>{link.name}</Link>
            ))}
          </div>
          <div className="flex gap-8 items-center text-2xl">
            {loggedIn? "" : (<Link href="/login">Login</Link>)}
            <Link href="/about">About</Link>
          </div>
        </nav>
    )
}