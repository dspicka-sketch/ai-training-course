import Image from "next/image";

export function Photo({ src, alt, className = "", position = "center", priority = false }: {
  src: string;
  alt: string;
  className?: string;
  /** CSS object-position, e.g. "50% 30%" to keep a face in frame. */
  position?: string;
  priority?: boolean;
}) {
  return (
    <div className={`photo-round relative overflow-hidden bg-sand ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
    </div>
  );
}
