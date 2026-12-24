import Draggable from "@/components/molecules/Draggable";

type StickerProps = {
  src: string;
  alt: string;
  tilt: number;
  order: number;
  className?: string;
};

const Sticker = ({ src, alt, tilt, order, className = "" }: StickerProps) => {
  const mask = { maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` };

  return (
    <Draggable className={`sticker ${className}`} tilt={tilt} order={order}>
      <img src={src} alt={alt} draggable={false} className="sticker-face" />
      <span className="sticker-glare" style={mask} aria-hidden />
      <span className="sticker-flap" style={mask} aria-hidden />
    </Draggable>
  );
};

export default Sticker;
