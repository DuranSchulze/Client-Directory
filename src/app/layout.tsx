import type { Metadata } from "next";
import { Josefin_Sans, Source_Code_Pro, Source_Sans_3 } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

// FilePino type (filepino.md §4): Source Sans 3 for UI, Josefin Sans for page titles only, Source Code Pro for IDs.
const sans = Source_Sans_3({ variable: "--font-sans", subsets: ["latin"], weight: ["400", "600", "700"] });
const display = Josefin_Sans({ variable: "--font-display", subsets: ["latin"], weight: ["400"] });
const code = Source_Code_Pro({ variable: "--font-code", subsets: ["latin"], weight: ["400"] });

export const metadata: Metadata = {
  title: "Client Directory · FilePino",
  description: "Accounting client records, contacts and Gmail activity.",
};

// Before first paint: saved sidebar state, and the saved theme or else light (FilePino internal tools are light-first). Keys are the directory's own.
const INIT = `try{var d=document.documentElement;d.dataset.sidebar=localStorage.getItem("directory.sidebar.collapsed")==="1"?"collapsed":"expanded";d.dataset.theme=localStorage.getItem("directory.theme")==="dark"?"dark":"light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${display.variable} ${code.variable} h-full antialiased`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: INIT }} /></head>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
