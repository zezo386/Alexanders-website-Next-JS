import Navbar from "@/components/Navbar";

export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
    return (
        <html
        lang="en"
        >
        <body className="h-full flex flex-col">
            <Navbar links={[{name: "Admin Panel", href: "/dashboard/admin"}]} loggedIn={true} />
            <div className="flex-1 min-h-0 bg-[#4194e6]">
            {children}
            </div>
        </body>
        </html>
    );
}