"use client";

import { MAINAO_BIO } from "@/data/portfolioData";
import { Smile } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import Tabs, { TabItem } from "../ui/Tabs";

const aboutTabs: TabItem[] = [
    {
        id: "intro",
        label: "intro",
        content: (
            <p className="font-handwriting text-xl leading-snug font-bold text-stone-900 dark:text-stone-100">
                {MAINAO_BIO.introText}
            </p>
        ),
    },
    {
        id: "education",
        label: "education",
        content: (
            <div className="space-y-2.5">
                {MAINAO_BIO.education.map((edu, idx) => (
                    <div
                        key={idx}
                        className="border-b border-amber-300/80 pb-1.5 last:border-none dark:border-amber-700/60"
                    >
                        <div className="font-bold text-[#1c1c1c] dark:text-amber-300">
                            {edu.school}
                        </div>
                        <div className="text-[11px] text-stone-700 dark:text-stone-300">
                            {edu.degree}
                        </div>
                        <div className="text-[10px] text-stone-500 dark:text-stone-400">
                            {edu.year}
                        </div>
                    </div>
                ))}
            </div>
        ),
    },
    {
        id: "experience",
        label: "experience",
        content: (
            <div className="space-y-2">
                {MAINAO_BIO.experience.map((exp, idx) => (
                    <div
                        key={idx}
                        className="border-b border-amber-300/80 pb-1.5 last:border-none dark:border-amber-700/60"
                    >
                        <div className="font-bold text-stone-900 dark:text-stone-100">
                            {exp.role}
                        </div>
                        <div className="text-[11px] font-medium text-amber-900 dark:text-amber-300">
                            {exp.company} ({exp.year})
                        </div>
                    </div>
                ))}
            </div>
        ),
    },
    {
        id: "skills",
        label: "skills",
        content: (
            <div>
                <div className="mb-1.5 font-bold text-amber-950 dark:text-amber-300">
                    Toolkit &amp; Capabilities:
                </div>
                <div className="flex flex-wrap gap-1">
                    {MAINAO_BIO.skills.map((skill, idx) => (
                        <span
                            key={idx}
                            className="font-mono-custom rounded border border-amber-300 bg-amber-200/90 px-1.5 py-0.5 text-[10px] text-amber-950 dark:border-amber-700 dark:bg-amber-900/80 dark:text-amber-200"
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        ),
    },
];

export default function LeftColumn() {
    const [polaroidFlipped, setPolaroidFlipped] = useState(false);

    const handlePolaroidClick = () => {
        setPolaroidFlipped(!polaroidFlipped);
        new Audio("/audio/click.mp3").play().catch(() => {});
    };

    return (
        <div className="border-outline bg-surface dark:bg-panel flex h-full flex-col items-center justify-between gap-6 border-b-2 p-5 md:border-r-2 md:border-b-0 dark:border-stone-700">
            {/* Polaroid Card */}
            <div
                onClick={handlePolaroidClick}
                className="shadow-retro group relative w-full max-w-60 -rotate-2 transform cursor-pointer rounded-sm border border-stone-300 bg-white p-3 pt-4 pb-5 transition-all hover:scale-105 hover:rotate-0 dark:border-stone-700 dark:bg-[#28241f]"
            >
                {/* Washi Tape on Top */}
                <div className="pointer-events-none absolute -top-3 left-1/2 z-10 h-6 w-20 -translate-x-1/2 rotate-1 border border-stone-300/60 bg-amber-200/80 opacity-90 shadow-sm dark:border-stone-600 dark:bg-amber-600/50"></div>

                {!polaroidFlipped ? (
                    <div>
                        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-sm border border-stone-300 bg-[#fffef8] p-2 transition-all group-hover:brightness-105 dark:border-stone-700 dark:bg-[#1a1815]">
                            {/* Mainao Chibi Avatar SVG */}
                            <Image
                                src="/images/avatar.webp"
                                alt="Mainao Baro"
                                fill
                                sizes="240px"
                                className="object-contain transition-transform duration-300 hover:scale-105"
                            />
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                            <div className="flex flex-col">
                                <span className="font-handwriting -mb-1 text-sm text-stone-500 dark:text-stone-400">
                                    trust me
                                </span>
                                <span className="font-handwriting text-2xl font-bold text-stone-800 dark:text-stone-100">
                                    THAT&apos;S ME ⤴
                                </span>
                            </div>
                            <span className="font-mono-custom text-[10px] text-stone-400 group-hover:text-pink-600 dark:text-stone-500 dark:group-hover:text-pink-400">
                                (click to flip)
                            </span>
                        </div>
                    </div>
                ) : (
                    <div>
                        <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-sm border border-stone-300 bg-[#fffef8] p-2 transition-all group-hover:brightness-105 dark:border-stone-700 dark:bg-[#1a1815]">
                            {/* Mainao Chibi Avatar Jump SVG */}
                            <Image
                                src="/images/avatar-jump.webp"
                                alt="Mainao Baro jumping"
                                fill
                                sizes="240px"
                                className="object-contain transition-transform duration-300 hover:scale-105"
                            />
                        </div>

                        <div className="font-handwriting mt-5 flex flex-col text-stone-800 dark:text-stone-200">
                            <p className="text-lg font-bold text-pink-600 dark:text-pink-400">
                                Hey there! ♡
                            </p>
                            <p className="text-base leading-snug text-stone-700 dark:text-stone-300">
                                Thanks for stopping by! Hope you like it around
                                here.
                            </p>
                        </div>
                    </div>
                )}
            </div>

            <div className="shadow-retro relative w-full max-w-65 rotate-1 transform rounded-sm border border-amber-300 bg-[#fef08a] p-4 pt-3 pb-5 transition-all hover:rotate-0 dark:border-amber-600/80 dark:bg-[#383216]">
                {/* Pin or Tape */}
                <div className="absolute -top-2 left-4 h-4 w-4 rounded-full border border-red-600 bg-red-400 shadow-sm"></div>

                <div className="mb-3 flex items-center justify-between border-b border-amber-400/80 pb-2 dark:border-amber-600/60">
                    <h3 className="font-handwriting flex items-center gap-1 text-2xl font-bold text-amber-950 dark:text-amber-300">
                        ABOUT ME -
                        <span>
                            <Smile size={24} />
                        </span>
                    </h3>
                </div>

                <Tabs tabs={aboutTabs} defaultTabId="intro" label="About me" />
            </div>
        </div>
    );
}
