"use client";

import { useTheme } from "next-themes";
import { Lightbulb } from "lucide-react";

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    const handleClick = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        new Audio("/audio/click.mp3").play().catch(() => {});
    };

    return (
        <div className="fixed top-4 right-4 z-50 sm:top-5 sm:right-6">
            <button
                onClick={handleClick}
                aria-label="Toggle dark mode"
                title="Toggle the lights"
                className="group/theme font-mono-custom shadow-retro hover:shadow-retro-lg flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#1c1c1c] bg-[#f7f3e8] px-3.5 py-2 text-xs font-bold text-[#1c1c1c] transition-all select-none hover:-translate-y-0.5 active:translate-y-0.5 dark:border-stone-600 dark:bg-[#201d19] dark:text-stone-200"
            >
                <Lightbulb
                    size={16}
                    className="text-stone-700 transition-transform duration-300 group-hover/theme:-rotate-12 dark:hidden"
                />
                <Lightbulb
                    size={16}
                    className="hidden fill-amber-300 text-amber-300 transition-transform duration-300 group-hover/theme:rotate-12 dark:block"
                />

                <span className="text-[11px] font-bold tracking-tight text-stone-800 transition-colors group-hover/theme:text-amber-600 dark:hidden">
                    Turn off lights
                </span>
                <span className="hidden text-[11px] font-bold tracking-tight text-amber-200 transition-colors group-hover/theme:text-amber-300 dark:inline">
                    Turn on lights
                </span>
            </button>
        </div>
    );
}
