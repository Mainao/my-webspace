import { MAINAO_BIO } from "@/data/portfolioData";
import { Heart } from "lucide-react";

export default function BottomBar() {
    return (
        <div className="font-mono-custom grid grid-cols-1 border-t-2 border-[#1c1c1c] bg-[#f7f3e8] text-xs text-stone-900 md:grid-cols-12 dark:border-stone-700 dark:bg-[#201d19] dark:text-stone-100">
            <div className="flex items-center justify-center border-b-2 border-[#1c1c1c] p-4 md:col-span-4 md:justify-start md:border-r-2 md:border-b-0 dark:border-stone-700">
                <span className="font-bold">© Mainao 2026</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 border-b-2 border-[#1c1c1c] p-4 md:col-span-5 md:border-r-2 md:border-b-0 dark:border-stone-700">
                {MAINAO_BIO.socialLinks.map((social) => (
                    <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-custom shadow-retro-sm transform rounded-full border border-[#1c1c1c] bg-white px-3 py-1 text-xs font-bold text-[#1c1c1c] transition-all hover:-translate-y-0.5 hover:bg-[#1c1c1c] hover:text-white dark:border-stone-600 dark:bg-[#28241f] dark:text-stone-100 dark:hover:bg-amber-400 dark:hover:text-stone-950"
                    >
                        {social.name}
                    </a>
                ))}
            </div>

            <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#f2ede0] p-3 md:col-span-3 dark:bg-[#181613]">
                <div className="flex items-center gap-1.5 text-xs text-stone-800 dark:text-stone-300">
                    <span>Crafted with</span>
                    <Heart size={16} />
                </div>
            </div>
        </div>
    );
}
