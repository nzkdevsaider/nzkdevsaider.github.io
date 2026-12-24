"use client";

import { useEffect, useRef, useState } from "react";
import StickerPeel from "@/components/molecules/StickerPeel";

const WIDE_SCREEN = "(width >= 48rem)";

const stickers = [
  {
    src: "/assets/stickers/octocat.webp",
    alt: "Sticker de Octocat con sable de luz",
    ratio: 0.86,
    rotate: 4,
    narrow: { width: 0.44, height: 0.55, x: 0.27, y: 0.3 },
    wide: { width: 0.29, height: 0.4, x: 0.82, y: 0.24 },
  },
  {
    src: "/assets/stickers/climate.webp",
    alt: "Sticker de Acción por el Clima",
    ratio: 1,
    rotate: -10,
    narrow: { width: 0.34, height: 0.4, x: 0.74, y: 0.22 },
    wide: { width: 0.2, height: 0.25, x: 0.74, y: 0.55 },
  },
  {
    src: "/assets/stickers/figma.webp",
    alt: "Sticker de Figma",
    ratio: 0.7,
    rotate: 9,
    narrow: { width: 0.17, height: 0.35, x: 0.57, y: 0.52 },
    wide: { width: 0.1, height: 0.2, x: 0.93, y: 0.52 },
  },
  {
    src: "/assets/stickers/fire.webp",
    alt: "Sticker: en caso de incendio, commit y pull request",
    ratio: 0.78,
    rotate: -6,
    narrow: { width: 0.31, height: 0.46, x: 0.75, y: 0.72 },
    wide: { width: 0.2, height: 0.28, x: 0.8, y: 0.81 },
  },
  {
    src: "/assets/stickers/typescript.webp",
    alt: "Sticker de TypeScript",
    ratio: 0.8,
    rotate: 12,
    narrow: { width: 0.26, height: 0.38, x: 0.25, y: 0.75 },
    wide: { width: 0.11, height: 0.17, x: 0.55, y: 0.11 },
  },
];

const StickerBoard = ({ className = "" }: { className?: string }) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const [board, setBoard] = useState<{ width: number; height: number; layout: "narrow" | "wide" }>();

  useEffect(() => {
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setBoard({
        width: contentRect.width,
        height: contentRect.height,
        layout: matchMedia(WIDE_SCREEN).matches ? "wide" : "narrow",
      }),
    );
    observer.observe(boardRef.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={boardRef} className={className}>
      {board &&
        stickers.map(({ src, alt, ratio, rotate, narrow, wide }) => {
          const slot = board.layout === "wide" ? wide : narrow;

          return (
            <StickerPeel
              key={`${board.layout}:${src}`}
              role="img"
              aria-label={alt}
              imageSrc={src}
              rotate={rotate}
              width={Math.min(board.width * slot.width, board.height * slot.height * ratio)}
              initialPosition={{ x: (slot.x - 0.5) * board.width, y: (slot.y - 0.5) * board.height }}
              peelBackHoverPct={30}
              peelBackActivePct={40}
            />
          );
        })}
    </div>
  );
};

export default StickerBoard;
