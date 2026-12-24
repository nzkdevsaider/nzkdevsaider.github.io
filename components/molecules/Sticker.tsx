"use client";

import { useRef, useState } from "react";

type StickerProps = {
  src: string;
  alt: string;
  rotation: number;
  className?: string;
};

const Sticker = ({ src, alt, rotation, className = "" }: StickerProps) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const grabbedAt = useRef<{ x: number; y: number } | null>(null);
  const mask = { maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` };

  const release = () => {
    grabbedAt.current = null;
  };

  return (
    <div
      className={`sticker ${className}`}
      style={{ translate: `${offset.x}px ${offset.y}px`, rotate: `${rotation}deg` }}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        grabbedAt.current = { x: event.clientX - offset.x, y: event.clientY - offset.y };
      }}
      onPointerMove={(event) => {
        if (!grabbedAt.current) return;
        setOffset({
          x: event.clientX - grabbedAt.current.x,
          y: event.clientY - grabbedAt.current.y,
        });
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <img src={src} alt={alt} draggable={false} className="sticker-face" />
      <span className="sticker-glare" style={mask} aria-hidden />
      <span className="sticker-flap" style={mask} aria-hidden />
    </div>
  );
};

export default Sticker;
