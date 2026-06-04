"use client";

import { useRef, useState, useCallback } from "react";
import HTMLFlipBook from "react-pageflip";
import { magazinePages, PageConfig } from "@/app/data/pages";
import { CoverLayout } from "./layouts/CoverLayout";
import { ArticleTextLeftLayout } from "./layouts/ArticleTextLeftLayout";
import { ArticleTextRightLayout } from "./layouts/ArticleTextRightLayout";
import { FullBleedLayout } from "./layouts/FullBleedLayout";
import { PhotoGrid3Layout } from "./layouts/PhotoGrid3Layout";
import { PhotoGrid4Layout } from "./layouts/PhotoGrid4Layout";
import { ArticleMultiLayout } from "./layouts/ArticleMultiLayout";
import { ArticlePhotoTopLayout } from "./layouts/ArticlePhotoTopLayout";
import { ArticleEditorialLayout } from "./layouts/ArticleEditorialLayout";
import { PhotoCaptionLayout } from "./layouts/PhotoCaptionLayout";
import { BackCoverLayout } from "./layouts/BackCoverLayout";
import { ScrapbookLayout } from "./layouts/ScrapbookLayout";

const PAGE_WIDTH = 490;
const PAGE_HEIGHT = 680;

function renderPage(page: PageConfig) {
  switch (page.template) {
    case "cover":            return <CoverLayout page={page} />;
    case "article-text-left":  return <ArticleTextLeftLayout page={page} />;
    case "article-text-right": return <ArticleTextRightLayout page={page} />;
    case "full-bleed":       return <FullBleedLayout page={page} />;
    case "photo-grid-3":     return <PhotoGrid3Layout page={page} />;
    case "photo-grid-4":     return <PhotoGrid4Layout page={page} />;
    case "article-multi":       return <ArticleMultiLayout page={page} />;
    case "article-photo-top":  return <ArticlePhotoTopLayout page={page} />;
    case "article-editorial":  return <ArticleEditorialLayout page={page} />;
    case "photo-caption":      return <PhotoCaptionLayout page={page} />;
    case "scrapbook":          return <ScrapbookLayout page={page} />;
    case "back-cover":       return <BackCoverLayout page={page} />;
    default:
      return <div className="mag-page p-page"><p className="mag-body">Page not found</p></div>;
  }
}

export function Magazine() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const flipBook = useRef<any>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = magazinePages.length;

  const onFlip = useCallback((e: { data: number }) => {
    setCurrentPage(e.data);
  }, []);

  const goNext = useCallback(() => {
    flipBook.current?.pageFlip()?.flipNext();
  }, []);

  const goPrev = useCallback(() => {
    flipBook.current?.pageFlip()?.flipPrev();
  }, []);

  const isFirst = currentPage === 0;
  const isLast = currentPage >= totalPages - 1;

  const getPageLabel = () => {
    if (currentPage === 0) return "Cover";
    if (currentPage >= totalPages - 1) return "Back Cover";
    return `${currentPage} — ${currentPage + 1}`;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
      <div className="flip-book-container">
        <HTMLFlipBook
          ref={flipBook}
          width={PAGE_WIDTH}
          height={PAGE_HEIGHT}
          size="fixed"
          minWidth={PAGE_WIDTH}
          maxWidth={PAGE_WIDTH}
          minHeight={PAGE_HEIGHT}
          maxHeight={PAGE_HEIGHT}
          drawShadow
          maxShadowOpacity={0.5}
          showCover
          mobileScrollSupport={false}
          onFlip={onFlip}
          style={{}}
          startPage={0}
          flippingTime={800}
          usePortrait={false}
          startZIndex={10}
          autoSize={false}
          clickEventForward
          useMouseEvents
          swipeDistance={30}
          showPageCorners={false}
          disableFlipByClick={false}
          className=""
        >
          {magazinePages.map((page, i) => (
            <div
              key={page.id}
              data-side={i % 2 === 0 ? "right" : "left"}
              style={{ width: PAGE_WIDTH, height: PAGE_HEIGHT, position: "relative" }}
            >
              {renderPage(page)}
            </div>
          ))}
        </HTMLFlipBook>
      </div>

      {/* Navigation controls */}
      <div className="magazine-nav">
        <button className="nav-btn" onClick={goPrev} disabled={isFirst} aria-label="Previous page">
          ‹
        </button>
        <span className="page-indicator">{getPageLabel()}</span>
        <button className="nav-btn" onClick={goNext} disabled={isLast} aria-label="Next page">
          ›
        </button>
      </div>
    </div>
  );
}
