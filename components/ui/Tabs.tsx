"use client";

import {
    useId,
    useRef,
    useState,
    type KeyboardEvent,
    type ReactNode,
} from "react";

export type TabItem = {
    id: string;
    label: string;
    content: ReactNode;
};

type TabsProps = {
    tabs: TabItem[];
    defaultTabId?: string;
    onChange?: (id: string) => void;
    label: string;
    className?: string;
};

export default function Tabs({
    tabs,
    defaultTabId,
    onChange,
    label,
    className,
}: TabsProps) {
    const [activeId, setActiveId] = useState(defaultTabId ?? tabs[0]?.id);
    const baseId = useId();
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const select = (id: string) => {
        setActiveId(id);
        onChange?.(id);
    };

    const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const last = tabs.length - 1;
        let next: number | null = null;

        switch (e.key) {
            case "ArrowRight":
            case "ArrowDown":
                next = index === last ? 0 : index + 1; // wrap
                break;
            case "ArrowLeft":
            case "ArrowUp":
                next = index === 0 ? last : index - 1; // wrap
                break;
            case "Home":
                next = 0;
                break;
            case "End":
                next = last;
                break;
            default:
                return;
        }

        e.preventDefault();
        select(tabs[next].id);
        tabRefs.current[next]?.focus();
    };

    return (
        <div className={className}>
            <div
                role="tablist"
                aria-label={label}
                aria-orientation="horizontal"
                className="mb-3 flex flex-wrap gap-1"
            >
                {tabs.map((tab, i) => {
                    const selected = tab.id === activeId;
                    return (
                        <button
                            key={tab.id}
                            ref={(el) => {
                                tabRefs.current[i] = el;
                            }}
                            role="tab"
                            id={`${baseId}-tab-${tab.id}`}
                            aria-selected={selected}
                            aria-controls={`${baseId}-panel-${tab.id}`}
                            tabIndex={selected ? 0 : -1}
                            onClick={() => select(tab.id)}
                            onKeyDown={(e) => onKeyDown(e, i)}
                            className={`font-mono-custom cursor-pointer rounded px-2 py-0.5 text-[10px] uppercase transition-colors ${
                                selected
                                    ? "bg-amber-950 font-bold text-[#fef08a] dark:bg-amber-400 dark:text-stone-950"
                                    : "bg-amber-200/80 text-amber-900 hover:bg-amber-300 dark:bg-amber-900/60 dark:text-amber-200 dark:hover:bg-amber-800"
                            }`}
                        >
                            {tab.label}
                        </button>
                    );
                })}
            </div>

            {tabs.map((tab) => (
                <div
                    key={tab.id}
                    role="tabpanel"
                    id={`${baseId}-panel-${tab.id}`}
                    aria-labelledby={`${baseId}-tab-${tab.id}`}
                    hidden={tab.id !== activeId}
                    tabIndex={0}
                    className="font-mono-custom min-h-40 rounded border border-amber-300/60 bg-amber-100/60 p-2.5 text-xs leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-[#282313] dark:text-amber-100"
                >
                    {tab.content}
                </div>
            ))}
        </div>
    );
}
