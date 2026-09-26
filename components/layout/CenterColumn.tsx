"use client";

import { PROJECTS_DATA } from "@/data/portfolioData";
import { ArrowUpRight, Sparkle } from "lucide-react";
import Image from "next/image";

export default function CenterColumn() {
    const projects = PROJECTS_DATA;

    return (
        <>
            <div className="flex h-full flex-col justify-between border-b-2 border-[#1c1c1c] bg-[#f7f3e8] p-6 md:border-r-2 md:border-b-0 dark:border-stone-700 dark:bg-[#201d19]">
                <div>
                    {/* Title Header */}
                    <div className="mb-6 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            <h2 className="font-pixel shadow-retro-sm inline-block rounded-lg border-2 border-[#1c1c1c] bg-white px-3 py-1.5 text-3xl tracking-tight text-[#1c1c1c] sm:text-4xl dark:border-stone-700 dark:bg-[#28241f] dark:text-stone-100">
                                Built for Fun
                            </h2>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-5">
                        {projects.map((project) => (
                            <a
                                key={project.id}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex cursor-pointer flex-col items-center gap-2"
                            >
                                <Image
                                    src={project.coverImage}
                                    alt={project.title}
                                    width={1024}
                                    height={1536}
                                    sizes="128px"
                                    className="h-auto w-32 transition-transform duration-300 group-hover:scale-105"
                                />
                                <h3 className="font-mono-custom flex items-center gap-1 text-center text-sm font-bold text-stone-900 transition-colors group-hover:text-pink-600 dark:text-stone-100 dark:group-hover:text-pink-400">
                                    {project.title}
                                    <ArrowUpRight
                                        size={14}
                                        className="opacity-0 transition-opacity group-hover:opacity-100"
                                    />
                                </h3>
                            </a>
                        ))}
                    </div>

                    <div className="mt-14 flex items-center justify-center gap-3">
                        <Sparkle
                            size={24}
                            className="animate-pulse text-purple-500"
                        />
                        <h2 className="font-pixel shadow-retro-sm inline-block rounded-lg border-2 border-[#1c1c1c] bg-white px-3 py-1.5 text-xl tracking-tight text-[#1c1c1c] dark:border-stone-700 dark:bg-[#28241f] dark:text-stone-100">
                            Beyond Code
                        </h2>
                        <Sparkle
                            size={24}
                            className="animate-pulse text-purple-500"
                        />
                    </div>
                </div>
                <div className="mt-8 border-t border-dashed border-stone-300 pt-4 text-center dark:border-stone-700">
                    <p className="font-handwriting text-xl text-stone-700 dark:text-stone-300">
                        Sound effects and music obtained from{" "}
                        <a
                            href="https://www.zapsplat.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline transition-colors hover:text-pink-600 dark:hover:text-pink-400"
                        >
                            zapsplat.com
                        </a>
                    </p>
                </div>
            </div>
        </>
    );
}
