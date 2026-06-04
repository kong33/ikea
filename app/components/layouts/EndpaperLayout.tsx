import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";

type Props = { page: PageConfig };

// Simple decorative endpaper — shown before the cover (left page of first spread)
const EndpaperLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content } = page;

  return (
    <div
      ref={ref}
      className="mag-page"
      style={{
        background: "#f8f6f2",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      {/* Decorative vertical rule */}
      <div
        style={{
          width: 1,
          height: 60,
          background: "var(--color-rule)",
        }}
      />

      <p
        style={{
          fontFamily: "var(--font-playfair)",
          fontSize: 11,
          fontStyle: "italic",
          letterSpacing: "0.15em",
          color: "var(--color-rule)",
          textAlign: "center",
        }}
      >
        {content.tagline || "Every space tells a story."}
      </p>

      <div
        style={{
          width: 1,
          height: 60,
          background: "var(--color-rule)",
        }}
      />

      {/* Issue label at bottom */}
      {content.issueLabel && (
        <p
          className="mag-caption"
          style={{
            position: "absolute",
            bottom: 30,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "var(--color-rule)",
          }}
        >
          {content.issueLabel}
        </p>
      )}
    </div>
  );
});

EndpaperLayout.displayName = "EndpaperLayout";
export { EndpaperLayout };
