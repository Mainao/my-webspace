"use client";

import Image from "next/image";

import { Mail, Sparkle, Sparkles } from "lucide-react";
import { MAINAO_BIO } from "@/data/portfolioData";
import Modal from "@/components/ui/Modal";
import SpriteCharacter from "@/components/ui/SpriteCharacter";
import { useState } from "react";

export default function HeaderBox() {
    const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

    return (
        <>
            <div className="border-outline grid grid-cols-1 border-b-2 md:grid-cols-12">
                <div className="group border-outline bg-panel relative flex flex-col justify-between overflow-hidden border-b-2 p-6 md:col-span-4 md:border-r-2 md:border-b-0">
                    <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                        <div
                            className="animate-pulse cursor-pointer text-purple-500 transition-transform hover:rotate-12"
                            title="Star sticker"
                        >
                            <Sparkle size={24} className="text-purple-500" />
                        </div>
                    </div>

                    <div className="relative">
                        <Image
                            src="/images/cute-logo.webp"
                            alt="Mainao"
                            width={80}
                            height={80}
                            className="absolute -top-6.5 -left-4.5"
                        />

                        <h1 className="font-pixel text-heading mt-8 mb-2 cursor-default text-3xl leading-none tracking-wider transition-colors hover:text-pink-600 sm:text-4xl lg:text-5xl dark:hover:text-pink-400">
                            MAINAO
                        </h1>
                        <p className="font-handwriting text-2xl leading-tight text-slate-700 dark:text-stone-300">
                            {MAINAO_BIO.title}
                        </p>
                    </div>

                    <div className="font-mono-custom mt-4 flex items-center justify-between border-t border-slate-300/60 pt-3 text-xs text-slate-600 dark:border-stone-700/80 dark:text-stone-400">
                        <span className="flex items-center gap-1">
                            <span className="h-2 w-2 animate-ping rounded-full bg-emerald-500"></span>
                            <span>Open to full-time roles</span>
                        </span>
                        <span>{MAINAO_BIO.location}</span>
                    </div>
                </div>

                <div className="border-outline bg-surface-muted relative flex items-center justify-center overflow-hidden border-b-2 p-5 md:col-span-5 md:border-r-2 md:border-b-0">
                    <div className="absolute bottom-3 left-3 cursor-pointer text-pink-500 transition-transform hover:scale-125">
                        <Sparkle size={24} className="text-pink-500" />
                    </div>

                    <div className="shadow-retro-sm torn-edge bg-card relative w-full max-w-md rounded-sm border border-stone-300/80 p-5 text-center sm:p-6 dark:border-stone-700">
                        <p className="font-handwriting text-2xl leading-snug text-stone-900 sm:text-3xl dark:text-stone-100">
                            {MAINAO_BIO.tagline}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => setIsEmailModalOpen(true)}
                    className="bg-panel hover:bg-panel-hover group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden p-6 transition-colors md:col-span-3"
                >
                    <div className="relative mb-3 transition-transform group-hover:-translate-y-1">
                        <div className="shadow-retro border-outline bg-envelope relative flex h-16 w-24 flex-col items-center justify-center overflow-hidden rounded-md border-2 dark:border-stone-600">
                            <div className="bg-envelope-flap absolute top-0 right-0 left-0 h-8 -skew-y-12 transform border-b-2 border-stone-600/40 dark:border-stone-500/40"></div>
                            <Mail
                                size={28}
                                className="text-outline z-10 transition-transform group-hover:scale-110 dark:text-stone-100"
                            />
                        </div>
                        <Sparkles
                            size={16}
                            className="absolute -top-2 -right-2 animate-spin text-amber-500"
                        />
                    </div>

                    <span className="font-handwriting text-heading flex items-center gap-1 text-2xl font-bold transition-colors group-hover:text-pink-600 dark:group-hover:text-pink-400">
                        Contact{" "}
                        <span>
                            <Mail size={16} />
                        </span>
                    </span>
                </button>
            </div>

            <Modal
                isOpen={isEmailModalOpen}
                onClose={() => setIsEmailModalOpen(false)}
                labelId="email-modal-title"
            >
                <div className="flex flex-1 flex-col items-center text-center">
                    <h2
                        id="email-modal-title"
                        className="font-handwriting text-heading text-3xl font-bold"
                    >
                        Drop an email
                    </h2>
                    <SpriteCharacter
                        frameCount={6}
                        basePath="/sprite"
                        alt="Animated character waving hello"
                        fps={6}
                        className="mt-2 h-28 w-auto"
                    />
                    <p className="font-mono-custom mt-4 flex-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                        This is placeholder content for the email modal — swap
                        this out for a real contact form whenever you&apos;re
                        ready. For now, feel free to reach out directly at{" "}
                        <span className="text-heading font-bold">
                            {MAINAO_BIO.email}
                        </span>
                        .
                    </p>
                </div>
            </Modal>
        </>
    );
}
