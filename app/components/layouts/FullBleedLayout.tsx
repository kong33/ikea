import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";

type Props = { page: PageConfig };

// Layout: full-page image with bottom text overlay
const FullBleedLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images } = page;
  const hero = images?.[0];

  return (
    <div ref={ref} className="mag-page" style={{ background: "#111" }}>
      {/* Full-bleed image */}
      <ImageSlot
        image={hero}
        style={{ position: "absolute", inset: 0, height: "100%" }}
      />

      {/* Gradient overlay at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "50%",
          background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, transparent 100%)",
        }}
      />

      {/* Text overlay */}
      {(content.category || content.title || content.subtitle) && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "32px",
            color: "#fff",
          }}
        >
          {content.category && (
            <p
              className="mag-category"
              style={{ color: "rgba(255,255,255,0.65)", marginBottom: 10 }}
            >
              {content.category}
            </p>
          )}
          {content.title && (
            <h2
              style={{
                fontFamily: "var(--font-pretendard)",
                fontSize: 30,
                fontWeight: 700,
                lineHeight: 1.15,
                color: "#fff",
                marginBottom: 8,
              }}
            >
              {content.title}
            </h2>
          )}
          {content.subtitle && (
            <p
              style={{
                fontFamily: "var(--font-lora)",
                fontSize: 12,
                fontStyle: "italic",
                color: "rgba(255,255,255,0.7)",
              }}
            >
              {content.subtitle}
            </p>
          )}
        </div>
      )}
    </div>
  );
});

FullBleedLayout.displayName = "FullBleedLayout";
export { FullBleedLayout };
