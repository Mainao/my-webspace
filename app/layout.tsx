import type { Metadata } from "next";
import { Press_Start_2P, Space_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Provider } from "@/providers/ThemeProvider";

const pressStart = Press_Start_2P({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-pixel",
    display: "optional",
    adjustFontFallback: false,
    fallback: [
        "ui-monospace",
        "SFMono-Regular",
        "Menlo",
        "Consolas",
        "monospace",
    ],
    preload: false,
});

const gaegu = localFont({
    src: [
        { path: "./fonts/gaegu-400.woff2", weight: "400", style: "normal" },
        { path: "./fonts/gaegu-700.woff2", weight: "700", style: "normal" },
    ],
    variable: "--font-handwriting",
    display: "swap",
    preload: true,
    adjustFontFallback: "Arial",
    fallback: ["system-ui", "sans-serif"],
});

const spaceMono = Space_Mono({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
    fallback: [
        "ui-monospace",
        "SFMono-Regular",
        "Menlo",
        "Consolas",
        "monospace",
    ],
    preload: false,
});

export const metadata: Metadata = {
    title: "Mainao — Senior Frontend Engineer",
    description: "A cozy corner of the internet.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={`${pressStart.variable} ${gaegu.variable} ${spaceMono.variable} h-full antialiased`}
        >
            <body className="flex min-h-full flex-col">
                <Provider>{children}</Provider>
            </body>
        </html>
    );
}
