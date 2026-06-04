import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline, highlightColorForPage } from "./renderInline";

type Props = { page: PageConfig };

const ScrapbookLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const hc = highlightColorForPage(pageNumber);

  return (
    <div
      ref={ref}
      className="mag-page"
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "28px 30px 36px",
        background: "#fff",
      }}
    >
      {/* Header */}
      <div style={{ flexShrink: 0, marginBottom: 14 }}>
        {content.category && (
          <p className="mag-category" style={{ marginBottom: 5 }}>{content.category}</p>
        )}
        {content.title && (
          <h2 style={{
            fontFamily: "var(--font-pretendard)",
            fontSize: 26,
            fontWeight: 700,
            lineHeight: 1.1,
            color: "var(--color-ink)",
            marginBottom: 10,
          }}>
            {content.title}
          </h2>
        )}
        <span className="mag-rule-full" style={{ display: "block" }} />
      </div>

      {/* ── Item 1: large photo left + number + text right ── */}
      <div style={{ display: "flex", gap: 16, flex: "0 0 46%", minHeight: 0, marginBottom: 16 }}>
        {/* Photo */}
        <div style={{ position: "relative", flex: "0 0 58%" }}>
          <ImageSlot image={images?.[0]} style={{ height: "100%", width: "100%" }} />
        </div>

        {/* Number + text */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", paddingTop: 4 }}>
          <span style={{
            fontFamily: "var(--font-pretendard)",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1,
            color: "var(--color-ink)",
            letterSpacing: "-0.02em",
            marginBottom: 6,
          }}>
            01
          </span>
          {images?.[0]?.caption && (
            <p style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-ink)",
              marginBottom: 7,
            }}>
              {images[0].caption}
            </p>
          )}
          <span style={{
            display: "block",
            width: 20,
            height: 1,
            background: "var(--color-accent)",
            marginBottom: 8,
          }} />
          {content.body?.[0] && (
            <p className="mag-body" style={{ fontSize: 10, lineHeight: 1.7 }}>
              {renderInline(content.body[0], hc)}
            </p>
          )}
        </div>
      </div>

      <span className="mag-rule-full" style={{ display: "block", marginBottom: 16, flexShrink: 0 }} />

      {/* ── Item 2: number + text left + photo right ── */}
      <div style={{ display: "flex", gap: 16, flex: 1, minHeight: 0 }}>
        {/* Number + text */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", paddingTop: 4 }}>
          <span style={{
            fontFamily: "var(--font-pretendard)",
            fontSize: 52,
            fontWeight: 700,
            lineHeight: 1,
            color: "var(--color-ink)",
            letterSpacing: "-0.02em",
            marginBottom: 6,
          }}>
            02
          </span>
          {images?.[1]?.caption && (
            <p style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-ink)",
              marginBottom: 7,
            }}>
              {images[1].caption}
            </p>
          )}
          <span style={{
            display: "block",
            width: 20,
            height: 1,
            background: "var(--color-accent)",
            marginBottom: 8,
          }} />
          {content.body?.[1] && (
            <p className="mag-body" style={{ fontSize: 10, lineHeight: 1.7 }}>
              {renderInline(content.body[1], hc)}
            </p>
          )}
        </div>

        {/* Photo */}
        <div style={{ position: "relative", flex: "0 0 55%" }}>
          <ImageSlot image={images?.[1]} style={{ height: "100%", width: "100%" }} />
        </div>
      </div>

      {pageNumber && (
        <span className="mag-page-number left">{pageNumber}</span>
      )}
    </div>
  );
});

ScrapbookLayout.displayName = "ScrapbookLayout";
export { ScrapbookLayout };
