import { forwardRef } from "react";
import { PageConfig } from "@/app/data/pages";

type Props = { page: PageConfig };

const BackCoverLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content } = page;

  return (
    <div
      ref={ref}
      className="mag-page"
      style={{
        background: "#1a1a1a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        color: "#fff",
      }}
    >
      <div style={{ textAlign: "center", padding: "40px" }}>
        <p
          className="mag-category"
          style={{ color: "rgba(255,255,255,0.4)", marginBottom: 24, letterSpacing: "0.4em" }}
        >
          {content.issueLabel}
        </p>
        <h2
          style={{
            fontFamily: "var(--font-pretendard)",
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#fff",
            marginBottom: 20,
          }}
        >
          {content.magazineTitle || "INTERIORS"}
        </h2>
        <div style={{ width: 32, height: 1, background: "rgba(255,255,255,0.3)", margin: "0 auto 20px" }} />
        <p
          style={{
            fontFamily: "var(--font-lora)",
            fontSize: 14,
            fontStyle: "italic",
            color: "rgba(255,255,255,0.55)",
            letterSpacing: "0.03em",
          }}
        >
          {content.tagline}
        </p>
      </div>
    </div>
  );
});

BackCoverLayout.displayName = "BackCoverLayout";
export { BackCoverLayout };
