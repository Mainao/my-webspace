"use client";

import GithubWidget from "@/components/layout/GithubWidget";
import { CURRENTLY_LEARNING, QUOTE } from "@/data/portfolioData";
import { GraduationCap, PauseCircle, PlayCircle } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export default function RightColumn() {
    const [isDancing, setIsDancing] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const handleFrogClick = () => {
        if (!audioRef.current) return;

        if (isDancing) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsDancing((prev) => !prev);
    };

    return (
        <div className="relative flex h-full flex-col items-center justify-between gap-6 bg-[#f7f3e8] p-5 dark:bg-[#201d19]">
            <GithubWidget />

            <div className="shadow-retro relative w-full max-w-65 rotate-1 transform rounded-sm border border-amber-300 bg-[#fef08a] p-4 pt-3 pb-5 transition-all hover:rotate-0 dark:border-amber-600/80 dark:bg-[#383216]">
                {/* Pin or Tape */}
                <div className="absolute -top-2 left-4 h-4 w-4 rounded-full border border-red-600 bg-red-400 shadow-sm"></div>

                <div className="mb-3 flex items-center justify-between border-b border-amber-400/80 pb-2 dark:border-amber-600/60">
                    <h3 className="font-handwriting flex items-center gap-1 text-2xl font-bold text-amber-950 dark:text-amber-300">
                        CURRENTLY LEARNING
                        <span>
                            <GraduationCap size={24} />
                        </span>
                    </h3>
                </div>

                <ul className="space-y-1.5">
                    {CURRENTLY_LEARNING.map((item) => (
                        <li
                            key={item}
                            className="font-mono-custom flex items-start gap-1.5 text-xs text-amber-950 dark:text-amber-100"
                        >
                            <span className="text-amber-700 dark:text-amber-400">
                                ▸
                            </span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* <div className="shadow-retro-sm torn-edge bg-card relative w-full max-w-65 rounded-sm border border-stone-300/80 p-4 text-center dark:border-stone-700">
                <p className="font-handwriting text-lg leading-snug text-stone-900 dark:text-stone-100">
                    {QUOTE.lines.map((line, i) => (
                        <span key={line}>
                            {line}
                            {i < QUOTE.lines.length - 1 && <br />}
                        </span>
                    ))}
                </p>
                <p className="font-mono-custom mt-2 text-right text-xs text-stone-500 dark:text-stone-400">
                    — {QUOTE.attribution}
                </p>
            </div> */}

            <button
                type="button"
                onClick={handleFrogClick}
                className="flex cursor-pointer flex-col items-center gap-1"
            >
                <Image
                    src={
                        isDancing
                            ? "/images/frog-dance.gif"
                            : "/images/frog.webp"
                    }
                    alt="Frog"
                    width={320}
                    height={270}
                    unoptimized={isDancing}
                    className="h-20 w-auto"
                />
                <span
                    className={`font-handwriting flex items-center gap-1 text-lg text-stone-700 dark:text-stone-300 ${isDancing ? "" : "animate-bounce"}`}
                >
                    {isDancing ? "pause" : "play me"}
                    {isDancing ? (
                        <PauseCircle size={18} className="text-pink-500" />
                    ) : (
                        <PlayCircle size={18} className="text-pink-500" />
                    )}
                </span>
            </button>
            <audio
                ref={audioRef}
                src="/audio/dance.mp3"
                onEnded={() => setIsDancing(false)}
            />
        </div>
    );
}
