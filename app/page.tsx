import BottomBar from "@/components/layout/BottomBar";
import CenterColumn from "@/components/layout/CenterColumn";
import HeaderBox from "@/components/layout/HeaderBox";
import LeftColumn from "@/components/layout/LeftColumn";
import RightColumn from "@/components/layout/RightColumn";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Home() {
    return (
        <div className="bg-grid-paper relative flex min-h-screen flex-col items-center justify-center px-3 py-6 transition-colors duration-300 select-none sm:px-6 md:px-8">
            <ThemeToggle />
            <main className="shadow-retro-lg border-outline bg-surface my-auto w-full max-w-7xl overflow-hidden rounded-2xl border-2 transition-colors duration-300 md:rounded-3xl">
                <HeaderBox />
                <div className="grid min-h-150 grid-cols-1 md:grid-cols-12">
                    <div className="md:col-span-3">
                        <LeftColumn />
                    </div>

                    <div className="md:col-span-6">
                        <CenterColumn />
                    </div>

                    <div className="md:col-span-3">
                        <RightColumn />
                    </div>
                </div>
                

                <BottomBar />
            </main>
        </div>
    );
}
