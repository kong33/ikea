import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline, highlightColorForPage } from "./renderInline";

type Props = { page: PageConfig };

const ArticlePhotoTopLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const hero = images?.[0];
  const hc = highlightColorForPage(pageNumber);

  return (
    <div ref={ref} className="mag-page" style={{ display: "flex", flexDirection: "column" }}>

      {/* Header */}
      <div style={{ padding: "28px 30px 12px", flexShrink: 0 }}>
        {content.category && (
          <p className="mag-category" style={{ marginBottom: 6 }}>{content.category}</p>
        )}
        <h2
          style={{
            fontFamily: "var(--font-pretendard)",
            fontSize: 34,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "var(--color-ink)",
            marginBottom: content.location ? 4 : 10,
          }}
        >
          {content.title}
        </h2>
        {content.location && (
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 9,
              fontWeight: 500,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--color-ink-light)",
              marginBottom: 10,
            }}
          >
            {content.location}
          </p>
        )}
        <span className="mag-rule-full" style={{ display: "block" }} />
      </div>

      {/* Hero photo — padded sides to feel less full-bleed */}
      <div style={{ padding: "0 30px", flexShrink: 0, height: "38%" }}>
        <div style={{ position: "relative", height: "100%", width: "100%" }}>
          <ImageSlot image={hero} style={{ height: "100%", width: "100%" }} />
          {hero?.caption && (
            <p
              className="mag-caption"
              style={{
                position: "absolute",
                bottom: 6,
                right: 10,
                background: "rgba(255,255,255,0.85)",
                padding: "2px 6px",
              }}
            >
              {hero.caption}
            </p>
          )}
        </div>
      </div>

      {/* Text block */}
      <div
        style={{
          padding: "16px 30px 32px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          overflow: "hidden",
        }}
      >
        {content.intro && (
          <p className="mag-intro" style={{ fontSize: 12 }}>{renderInline(content.intro, hc)}</p>
        )}
        {content.body?.map((para, i) => (
          <p key={i} className="mag-body">{renderInline(para, hc)}</p>
        ))}
        {content.pullQuote && (
          <p className="mag-pull-quote" style={{ marginTop: "auto" }}>{renderInline(content.pullQuote, hc)}</p>
        )}
      </div>

      {pageNumber && (
        <span className="mag-page-number left">{pageNumber}</span>
      )}
    </div>
  );
});

ArticlePhotoTopLayout.displayName = "ArticlePhotoTopLayout";
export { ArticlePhotoTopLayout };
