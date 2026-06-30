import "./globals.css";
import Navbar from "@/components/Navbar";
import CursorTrail from "@/components/CursorTrail";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <CursorTrail />
        <main className="pt-24">{children}</main>
      </body>
    </html>
  );
}