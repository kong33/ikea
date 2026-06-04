import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline } from "./renderInline";

type Props = { page: PageConfig };

/**
 * Photo + caption list layout — mirrors the "Contents" page style:
 *  each image sits on the left, with a title + description on the right.
 *  Up to 3 images stacked vertically.
 */
const PhotoCaptionLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;

  return (
    <div ref={ref} className="mag-page" style={{ display: "flex", flexDirection: "column" }}>

      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div style={{ padding: "28px 30px 14px", flexShrink: 0 }}>
        {content.category && (
          <p className="mag-category" style={{ marginBottom: 6 }}>{content.category}</p>
        )}
        {content.title && (
          <h3
            style={{
              fontFamily: "var(--font-pretendard)",
              fontSize: 26,
              fontWeight: 700,
              lineHeight: 1.1,
              color: "var(--color-ink)",
              marginBottom: 10,
            }}
          >
            {content.title}
          </h3>
        )}
        <span className="mag-rule-full" style={{ display: "block" }} />
      </div>

      {/* ── Photo + caption rows ─────────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          padding: "4px 30px 36px",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          overflow: "hidden",
        }}
      >
        {images?.map((img, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              gap: 14,
              flex: 1,
              minHeight: 0,
            }}
          >
            {/* Thumbnail */}
            <div style={{ position: "relative", flexShrink: 0, width: "42%" }}>
              <ImageSlot image={img} style={{ height: "100%", width: "100%" }} />
            </div>

            {/* Text */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 5 }}>
              {img.caption && (
                <p
                  style={{
                    fontFamily: "var(--font-pretendard)",
                    fontSize: 13,
                    fontWeight: 600,
                    lineHeight: 1.25,
                    color: "var(--color-ink)",
                  }}
                >
                  {img.caption}
                </p>
              )}
              {/* Use the body array by index for per-photo descriptions */}
              {content.body?.[i] && (
                <p className="mag-body" style={{ fontSize: 10.5 }}>
                  {renderInline(content.body[i])}
                </p>
              )}
              <span
                style={{
                  display: "block",
                  width: 24,
                  height: 1,
                  background: "var(--color-rule)",
                  marginTop: 4,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {pageNumber && (
        <span className="mag-page-number right">{pageNumber}</span>
      )}
    </div>
  );
});

PhotoCaptionLayout.displayName = "PhotoCaptionLayout";
export { PhotoCaptionLayout };
