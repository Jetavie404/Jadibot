import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SupportChat from "../components/support-chat";
const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const metadata: Metadata = { title: "Jetavie404 Jadibot", description: "Kelola WhatsApp bot dengan workspace yang simpel, cepat, dan modern.", applicationName: "Jetavie404 Jadibot" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="id"><body className={font.variable}>{children}<SupportChat/></body></html>; }
