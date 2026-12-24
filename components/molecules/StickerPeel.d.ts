import type { FC, HTMLAttributes } from "react";

type StickerPeelProps = HTMLAttributes<HTMLDivElement> & {
  imageSrc: string;
  width?: number;
  rotate?: number;
  peelBackHoverPct?: number;
  peelBackActivePct?: number;
  initialPosition?: "center" | { x: number; y: number };
};

declare const StickerPeel: FC<StickerPeelProps>;

export default StickerPeel;
