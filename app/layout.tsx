import type { Metadata } from "next";
import { Press_Start_2P, Gaegu, Space_Mono } from "next/font/google";
import "./globals.css";
import { Provider } from "@/providers/ThemeProvider";

const pressStart = Press_Start_2P({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-pixel",
    display: "optional",
});

const gaegu = Gaegu({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-handwriting",
    display: "optional",
});

const spaceMono = Space_Mono({
    weight: ["400", "700"],
    subsets: ["latin"],
    variable: "--font-mono",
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
