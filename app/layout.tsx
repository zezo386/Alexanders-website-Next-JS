import Navbar from "@/components/Navbar";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
    >
      <body className="h-full flex flex-col">
        <div className="flex-1 min-h-0 bg-[#4194e6]">
          {children}
        </div>
      </body>
    </html>
  );
}
