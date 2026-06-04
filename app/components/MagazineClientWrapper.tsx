"use client";

import dynamic from "next/dynamic";

const Magazine = dynamic(
  () => import("./Magazine").then((m) => m.Magazine),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          width: 980,
          height: 680,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: 10,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#aaa",
          }}
        >
          Loading…
        </span>
      </div>
    ),
  }
);

export function MagazineClientWrapper() {
  return <Magazine />;
}
