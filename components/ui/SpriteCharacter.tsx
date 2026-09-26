"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type SpriteCharacterProps = {
    frameCount: number;
    basePath: string;
    alt: string;
    frameWidth?: number;
    frameHeight?: number;
    fps?: number;
    className?: string;
};

export default function SpriteCharacter({
    frameCount,
    basePath,
    alt,
    frameWidth = 416,
    frameHeight = 454,
    fps = 6,
    className,
}: SpriteCharacterProps) {
    const [frame, setFrame] = useState(1);

    useEffect(() => {
        const interval = setInterval(() => {
            setFrame((prev) => (prev % frameCount) + 1);
        }, 1000 / fps);
        return () => clearInterval(interval);
    }, [frameCount, fps]);

    return (
        <Image
            src={`${basePath}/${frame}.png`}
            alt={alt}
            width={frameWidth}
            height={frameHeight}
            className={className}
        />
    );
}
