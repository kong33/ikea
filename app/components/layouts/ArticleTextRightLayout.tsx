import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline, highlightColorForPage } from "./renderInline";

type Props = { page: PageConfig };

// Layout: image left (top 55%), text column right
const ArticleTextRightLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const hero = images?.[0];
  const hc = highlightColorForPage(pageNumber);

  return (
    <div ref={ref} className="mag-page">
      {/* Hero image fills top */}
      <div style={{ position: "relative", height: "50%" }}>
        <ImageSlot
          image={hero}
          style={{ height: "100%", width: "100%" }}
        />
        {/* Category tag over image */}
        {content.category && (
          <div
            style={{
              position: "absolute",
              bottom: 16,
              left: 20,
              background: "rgba(255,255,255,0.92)",
              padding: "5px 10px",
            }}
          >
            <span className="mag-category">{content.category}</span>
          </div>
        )}
      </div>

      {/* Text block */}
      <div style={{ padding: "24px 32px 36px", display: "flex", flexDirection: "column", gap: 12 }}>
        {content.title && (
          <h3 className="mag-title-lg" style={{ fontSize: 24 }}>{content.title}</h3>
        )}
        {content.intro && (
          <p className="mag-intro" style={{ fontSize: 12 }}>{renderInline(content.intro, hc)}</p>
        )}
        <span className="mag-rule-full" style={{ display: "block" }} />
        {content.body?.map((para, i) => (
          <p key={i} className="mag-body">{renderInline(para, hc)}</p>
        ))}
        {content.pullQuote && (
          <p className="mag-pull-quote" style={{ marginTop: 8 }}>{renderInline(content.pullQuote, hc)}</p>
        )}
        {hero?.caption && (
          <p className="mag-caption" style={{ marginTop: "auto", paddingTop: 12 }}>
            {hero.caption}
          </p>
        )}
      </div>

      {pageNumber && (
        <span className="mag-page-number right">{pageNumber}</span>
      )}
    </div>
  );
});

ArticleTextRightLayout.displayName = "ArticleTextRightLayout";
export { ArticleTextRightLayout };
