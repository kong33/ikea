import Image from "next/image";
import { MagazineImage } from "@/app/data/pages";

type Props = {
  image?: MagazineImage;
  style?: React.CSSProperties;
  showCaption?: boolean;
};

export function ImageSlot({ image, style, showCaption = false }: Props) {
  return (
    <div style={{ position: "relative", ...style }}>
      <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
        {image?.src ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            style={{ objectFit: "cover" }}
            sizes="490px"
            quality={95}
          />
        ) : (
          <div className="img-placeholder">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span>Add your photo</span>
          </div>
        )}
      </div>
      {showCaption && image?.caption && (
        <p className="mag-caption" style={{ marginTop: 6 }}>{image.caption}</p>
      )}
    </div>
  );
}
