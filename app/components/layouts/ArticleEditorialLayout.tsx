import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline, highlightColorForPage } from "./renderInline";

type Props = { page: PageConfig };

/**
 * Editorial magazine layout — mirrors the classic "Editor Letter" spread:
 *
 *  CATEGORY
 *  ──
 *  BIG TITLE
 *  ─────────────────────────────────────────
 *  Italic intro spanning full width
 *  ─────────────────────────────────────────
 *  Body text (left col)  │  [Photo]
 *  body text cont...     │  caption
 *  body text cont...     │
 *  "pull quote"          │  extra text
 *                              pg. N
 */
const ArticleEditorialLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const photo = images?.[0];
  const hc = highlightColorForPage(pageNumber);

  return (
    <div ref={ref} className="mag-page" style={{ display: "flex", flexDirection: "column" }}>

      {/* ── Header block ──────────────────────────────────────────────── */}
      <div style={{ padding: "28px 30px 0", flexShrink: 0 }}>
        {content.category && (
          <p className="mag-category" style={{ marginBottom: 6 }}>{content.category}</p>
        )}
        {content.title && (
          <h2
            style={{
              fontFamily: "var(--font-pretendard)",
              fontSize: 40,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: "var(--color-ink)",
              marginBottom: content.location ? 4 : 12,
            }}
          >
            {content.title}
          </h2>
        )}
        {content.location && (
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 9,
              fontWeight: 500,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--color-ink-light)",
              marginBottom: 12,
            }}
          >
            {content.location}
          </p>
        )}
        <span className="mag-rule-full" style={{ display: "block" }} />
      </div>

      {/* ── Intro quote — full width ───────────────────────────────────── */}
      {content.intro && (
        <div style={{ padding: "12px 30px 10px", flexShrink: 0 }}>
          <p
            style={{
              fontFamily: "var(--font-pretendard)",
              fontSize: 12.5,
              lineHeight: 1.65,
              color: "var(--color-ink)",
            }}
          >
            {renderInline(content.intro, hc)}
          </p>
          <span className="mag-rule-full" style={{ display: "block", marginTop: 10 }} />
        </div>
      )}

      {/* ── Two-column body: text left / photo right ───────────────────── */}
      <div
        style={{
          display: "flex",
          flex: 1,
          padding: "12px 30px 36px",
          gap: 18,
          overflow: "hidden",
          minHeight: 0,
        }}
      >
        {/* Left: body text */}
        <div
          style={{
            flex: "0 0 52%",
            display: "flex",
            flexDirection: "column",
            gap: 9,
            overflow: "hidden",
          }}
        >
          {content.body?.map((para, i) => (
            <p key={i} className="mag-body">{renderInline(para, hc)}</p>
          ))}
          {content.pullQuote && (
            <p className="mag-pull-quote" style={{ marginTop: "auto", whiteSpace: "pre-line" }}>
              {renderInline(content.pullQuote, hc)}
            </p>
          )}
        </div>

        {/* Right: photo + caption + author */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <div style={{ position: "relative", flex: "0 0 72%" }}>
            <ImageSlot image={photo} style={{ height: "100%", width: "100%" }} />
          </div>

          {photo?.caption && (
            <p className="mag-caption" style={{ lineHeight: 1.6 }}>{photo.caption}</p>
          )}

          {/* Author signature area */}
          {content.author && (
            <p
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: 15,
                fontStyle: "italic",
                color: "var(--color-ink)",
                marginTop: "auto",
              }}
            >
              {content.author}
            </p>
          )}
        </div>
      </div>

      {pageNumber && (
        <span className="mag-page-number left">{pageNumber}</span>
      )}
    </div>
  );
});

ArticleEditorialLayout.displayName = "ArticleEditorialLayout";
export { ArticleEditorialLayout };
