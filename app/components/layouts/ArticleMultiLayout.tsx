import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline } from "./renderInline";

type Props = { page: PageConfig };

// Layout: title + intro text on top, row of 2–3 photos below
const ArticleMultiLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const [main, ...rest] = images ?? [];

  return (
    <div ref={ref} className="mag-page">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "36px 32px 36px",
          gap: 16,
        }}
      >
        {/* Text header */}
        <div style={{ flex: "0 0 auto" }}>
          {content.category && (
            <p className="mag-category" style={{ marginBottom: 8 }}>{content.category}</p>
          )}
          {content.title && (
            <h2 className="mag-title-lg" style={{ marginBottom: 10 }}>{content.title}</h2>
          )}
          <span className="mag-rule-full" style={{ display: "block", marginBottom: 12 }} />
          {content.intro && (
            <p className="mag-intro" style={{ fontSize: 12, marginBottom: 10 }}>{renderInline(content.intro)}</p>
          )}
          {content.body?.map((para, i) => (
            <p key={i} className="mag-body" style={{ marginBottom: 8 }}>{renderInline(para)}</p>
          ))}
        </div>

        {/* Main image */}
        {main && (
          <div style={{ flex: "0 0 38%", position: "relative" }}>
            <ImageSlot image={main} style={{ height: "100%", width: "100%" }} showCaption />
          </div>
        )}

        {/* Secondary images row */}
        {rest.length > 0 && (
          <div style={{ flex: "0 0 25%", display: "flex", gap: 10 }}>
            {rest.map((img, i) => (
              <div key={i} style={{ flex: 1, position: "relative" }}>
                <ImageSlot image={img} style={{ height: "100%", width: "100%" }} showCaption />
              </div>
            ))}
          </div>
        )}
      </div>

      {pageNumber && (
        <span className="mag-page-number left">{pageNumber}</span>
      )}
    </div>
  );
});

ArticleMultiLayout.displayName = "ArticleMultiLayout";
export { ArticleMultiLayout };
