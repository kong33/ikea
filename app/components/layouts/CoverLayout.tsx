"use client";

import { forwardRef, useLayoutEffect, useRef } from "react";
import { PageConfig } from "@/app/data/pages";
import { ImageSlot } from "./ImageSlot";

type Props = { page: PageConfig };

const CoverLayout = forwardRef<HTMLDivElement, Props>(({ page }, ref) => {
  const { content, images } = page;
  const hero = images?.[0];

  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  // Stretch "IDEA" to exactly fill the container width
  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    const text = textRef.current;
    if (!wrap || !text) return;
    text.style.transform = "scaleX(1)"; // reset before measuring
    const scale = wrap.offsetWidth / text.offsetWidth;
    text.style.transform = `scaleX(${scale})`;
    text.style.transformOrigin = "left center";
  }, []);

  return (
    <div ref={ref} className="mag-page" style={{ background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>

      {/* ── Top white bar: full-width title ─────────────────────────────── */}
      <div style={{ background: "#fff", padding: "18px 22px 10px", flexShrink: 0 }}>
        {/* Title row — scaleX fills container */}
        <div ref={wrapRef} style={{ overflow: "hidden", lineHeight: 1 }}>
          <span
            ref={textRef}
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: 100,
              fontWeight: 900,
              letterSpacing: "-0.01em",
              color: "#111",
              lineHeight: 0.88,
              display: "inline-block",
              whiteSpace: "nowrap",
            }}
          >
            {content.magazineTitle || "IDEA"}
            <sup
              style={{
                fontSize: "0.2em",
                fontWeight: 700,
                verticalAlign: "super",
                letterSpacing: 0,
              }}
            >
              ®
            </sup>
          </span>
        </div>

        {/* Tagline below title */}
        {content.subtitle && (
          <p
            style={{
              fontFamily: "var(--font-lora)",
              fontSize: 12,
              fontStyle: "italic",
              color: "#333",
              marginTop: 8,
              letterSpacing: "0.01em",
            }}
          >
            {content.subtitle}
          </p>
        )}
      </div>

      {/* ── Photo section ───────────────────────────────────────────────── */}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>
        <ImageSlot image={hero} style={{ height: "100%", width: "100%" }} />

        {/* ── Bottom product strip ─────────────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            bottom: 0, left: 0, right: 0,
            background: "rgba(255,255,255,0.94)",
            padding: "10px 20px 12px",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: 9,
                fontWeight: 600,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#888",
                marginBottom: 2,
              }}
            >
              {content.category || "INTERIORS"}
            </p>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: 22,
                fontWeight: 800,
                color: "#111",
                letterSpacing: "-0.02em",
                lineHeight: 1,
              }}
            >
              {content.tagline || "나만의 공간"}
            </p>
          </div>

          {/* Mini logo badge */}
          <div
            style={{
              background: "#111",
              color: "#fff",
              padding: "6px 10px",
              textAlign: "center",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: 11,
                fontWeight: 900,
                letterSpacing: "0.05em",
                lineHeight: 1,
              }}
            >
              {content.magazineTitle || "IDEA"}
            </p>
            <p
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: 7,
                fontWeight: 400,
                letterSpacing: "0.15em",
                color: "rgba(255,255,255,0.7)",
                marginTop: 2,
              }}
            >
              {content.issueLabel || "No. 01"}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
});

CoverLayout.displayName = "CoverLayout";
export { CoverLayout };
