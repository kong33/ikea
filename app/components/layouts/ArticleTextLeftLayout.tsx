import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";
import { renderInline } from "./renderInline";

type Props = { page: PageConfig };

// Layout: large editorial headline fills top half, text column left, image right
const ArticleTextLeftLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const hero = images?.[0];

  return (
    <div ref={ref} className="mag-page">
      {/* Top section — category + giant title */}
      <div style={{ padding: "36px 32px 0" }}>
        {content.category && (
          <p className="mag-category" style={{ marginBottom: 10 }}>{content.category}</p>
        )}
        <span className="mag-rule" style={{ display: "block", marginBottom: 14 }} />
        <h2 className="mag-title-xl" style={{ marginBottom: 4, fontSize: 38 }}>
          {content.title}
        </h2>
        {content.location && (
          <p
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 10,
              fontWeight: 400,
              letterSpacing: "0.2em",
              color: "var(--color-ink-light)",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            {content.location}
          </p>
        )}
        <span className="mag-rule-full" style={{ display: "block" }} />
      </div>

      {/* Body: left text + right image */}
      <div style={{ display: "flex", flex: 1, padding: "20px 32px 36px", gap: 20, height: "calc(100% - 148px)" }}>
        {/* Text column */}
        <div style={{ flex: "0 0 52%", display: "flex", flexDirection: "column", gap: 14 }}>
          {content.intro && (
            <p className="mag-intro" style={{ fontSize: 12 }}>{renderInline(content.intro)}</p>
          )}
          {content.body?.map((para, i) => (
            <p key={i} className="mag-body">{renderInline(para)}</p>
          ))}
          {content.pullQuote && (
            <div style={{ marginTop: 8 }}>
              <p className="mag-pull-quote">{renderInline(content.pullQuote)}</p>
            </div>
          )}
        </div>

        {/* Hero image */}
        <div style={{ flex: 1, position: "relative" }}>
          <ImageSlot
            image={hero}
            style={{ height: "100%", width: "100%" }}
            showCaption
          />
        </div>
      </div>

      {pageNumber && (
        <span className="mag-page-number left">{pageNumber}</span>
      )}
    </div>
  );
});

ArticleTextLeftLayout.displayName = "ArticleTextLeftLayout";
export { ArticleTextLeftLayout };
