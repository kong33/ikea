import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";

type Props = { page: PageConfig };

const PhotoGrid4Layout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const [img1, img2, img3, img4] = images ?? [];

  return (
    <div ref={ref} className="mag-page">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "28px 28px 48px",
          gap: 10,
          boxSizing: "border-box",
        }}
      >
        {/* Header */}
        <div style={{ flexShrink: 0, marginBottom: 4 }}>
          {content.category && (
            <p className="mag-category" style={{ marginBottom: 4 }}>{content.category}</p>
          )}
          {content.title && (
            <h3 className="mag-title-md">{content.title}</h3>
          )}
        </div>

        {/* 2×2 grid */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            gap: 10,
            minHeight: 0,
          }}
        >
          {[img1, img2, img3, img4].map((img, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                minHeight: 0,
                gap: 4,
              }}
            >
              {/* Image fills available space */}
              <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
                <ImageSlot image={img} style={{ height: "100%", width: "100%" }} />
              </div>
              {/* Caption sits below image, never overlaps */}
              {img?.caption && (
                <p
                  className="mag-caption"
                  style={{
                    flexShrink: 0,
                    lineHeight: 1.4,
                    overflow: "hidden",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {img.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {pageNumber && (
        <span className="mag-page-number right">{pageNumber}</span>
      )}
    </div>
  );
});

PhotoGrid4Layout.displayName = "PhotoGrid4Layout";
export { PhotoGrid4Layout };
