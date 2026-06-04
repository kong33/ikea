import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";

type Props = { page: PageConfig };

// Layout: one large photo top, two smaller photos below, caption text at bottom
const PhotoGrid3Layout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images, pageNumber } = page;
  const [img1, img2, img3] = images ?? [];

  return (
    <div ref={ref} className="mag-page">
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          padding: "28px 28px 36px",
          gap: 10,
        }}
      >
        {/* Category header */}
        {content.category && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 2 }}>
            <span className="mag-rule" />
            <span className="mag-category">{content.category}</span>
          </div>
        )}

        {/* Top large photo */}
        <div style={{ flex: "0 0 45%", position: "relative" }}>
          <ImageSlot image={img1} style={{ height: "100%", width: "100%" }} showCaption />
        </div>

        {/* Two bottom photos */}
        <div style={{ flex: "0 0 35%", display: "flex", gap: 10 }}>
          <div style={{ flex: 1, position: "relative" }}>
            <ImageSlot image={img2} style={{ height: "100%", width: "100%" }} showCaption />
          </div>
          <div style={{ flex: 1, position: "relative" }}>
            <ImageSlot image={img3} style={{ height: "100%", width: "100%" }} showCaption />
          </div>
        </div>

        {/* Text note at bottom */}
        {content.body && (
          <div style={{ marginTop: "auto" }}>
            <span className="mag-rule-full" style={{ display: "block", marginBottom: 10 }} />
            {content.body.map((para, i) => (
              <p key={i} className="mag-caption" style={{ lineHeight: 1.7 }}>{para}</p>
            ))}
          </div>
        )}
      </div>

      {pageNumber && (
        <span className="mag-page-number right">{pageNumber}</span>
      )}
    </div>
  );
});

PhotoGrid3Layout.displayName = "PhotoGrid3Layout";
export { PhotoGrid3Layout };
