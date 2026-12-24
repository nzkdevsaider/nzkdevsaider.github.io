"use client";

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";

type DraggableProps = {
  children: ReactNode;
  className?: string;
  tilt?: number;
  order?: number;
};

const DRAG_THRESHOLD = 4;

const Draggable = ({ children, className = "", tilt = 0, order = 0 }: DraggableProps) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const wasDragged = useRef(false);
  const style = {
    translate: `${offset.x}px ${offset.y}px`,
    rotate: `${tilt}deg`,
    "--order": order,
  } as CSSProperties;

  const startDrag = (down: PointerEvent) => {
    wasDragged.current = false;
    const originX = down.clientX - offset.x;
    const originY = down.clientY - offset.y;
    const listeners = new AbortController();

    const move = (event: globalThis.PointerEvent) => {
      const distance = Math.hypot(event.clientX - down.clientX, event.clientY - down.clientY);
      wasDragged.current ||= distance >= DRAG_THRESHOLD;
      if (wasDragged.current) setOffset({ x: event.clientX - originX, y: event.clientY - originY });
    };
    const stop = () => listeners.abort();

    addEventListener("pointermove", move, { signal: listeners.signal });
    addEventListener("pointerup", stop, { signal: listeners.signal });
    addEventListener("pointercancel", stop, { signal: listeners.signal });
  };

  return (
    <div
      className={`draggable ${className}`}
      style={style}
      onPointerDown={startDrag}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        if (wasDragged.current) event.preventDefault();
      }}
    >
      {children}
    </div>
  );
};

export default Draggable;
