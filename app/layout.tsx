import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className="h-full flex flex-col">
        <nav className="w-full shrink-0 h-[120px] flex justify-between bg-gradient-to-r from-[#0f23fa] via-[#0f85fa] to-[#4fdbe8] px-10 py-10 border-b-3 border-blue-400">
          <div className="flex gap-8 items-center text-2xl">
            <Link href="/">Home</Link>
            <Link href="/dashboard">Dashboard</Link>
            <Link href=""></Link>
          </div>
          <div className="flex gap-8 items-center text-2xl">
            <Link href="/login">Login</Link>
            <Link href="/about">About</Link>
          </div>
        </nav>
        <div className="flex-1 min-h-0 bg-[#4194e6]">
          {children}
        </div>
        
      </body>

    </html>
  );
}
