import { useState } from "react";
import { Link } from "react-router";
import "./Home.scss";

const filters = [
  { label: "ALL", value: "all" },
  { label: "ARCHIVES", value: "archives" },
  { label: "DOCUMENTS", value: "documents" },
  { label: "IMAGES", value: "images" },
  { label: "VIDEO & AUDIO", value: "media" },
];

const tools = [
  {
    category: "archives",
    formats: "ZIP · 7Z · TAR",
    icon: "archive",
    title: "Archive Compressor",
    description:
      "Bundle folders and shrink ZIP, TAR, or 7Z archives with adjustable deflate levels.",
    savings: "Avg −68% size",
    path: "/Compress",
  },
  {
    category: "documents",
    formats: "PDF",
    icon: "pdf",
    title: "PDF Optimizer",
    description:
      "Downsample embedded photos and strip redundant metadata while keeping vector text sharp.",
    savings: "Avg −78% size",
    path: "/Compress",
  },
  {
    category: "images",
    formats: "PNG · JPG · WEBP",
    icon: "image",
    title: "Image Optimizer",
    description:
      "Reduce PNG, JPG, and WebP file weight with lossless or smart-lossy presets.",
    savings: "Avg −82% size",
    path: "/CustomCompress",
  },
  {
    category: "media",
    formats: "MP4 · MOV · WEBM",
    icon: "video",
    title: "Video Compressor",
    description:
      "Transcode clips to H.264 or AV1 for faster sharing without visible banding.",
    savings: "Avg −74% size",
    path: "/CustomCompress",
  },
  {
    category: "media",
    formats: "MP3 · WAV · AAC",
    icon: "audio",
    title: "Audio Shrinker",
    description:
      "Convert heavy WAV recordings into crisp, web-ready MP3 or AAC tracks.",
    savings: "Avg −85% size",
    path: "/Compress",
  },
  {
    category: "documents",
    formats: "DOCX · PPTX",
    icon: "document",
    title: "Document Suite",
    description:
      "Compress embedded media inside Office presentations and reports before emailing.",
    savings: "Avg −64% size",
    path: "/Compress",
  },
];

const ToolIcon = ({ name }) => {
  const iconPaths = {
    archive: (
      <>
        <path d="M3 7h7l2 2h9v10H3z" />
        <path d="M12 10v1m0 2v1m0 2v1" />
      </>
    ),
    pdf: (
      <>
        <path d="M6 3.5h8l4 4V20H6z" />
        <path d="M14 3.5V8h4M9 12h6m-6 3h6" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="1" />
        <circle cx="9" cy="10" r="1.5" />
        <path d="m4 18 5-5 3 3 3-4 5 6" />
      </>
    ),
    video: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m10 9 5 3-5 3z" />
      </>
    ),
    audio: (
      <>
        <path d="M4 13v-2m4 6V7m4 12V5m4 14V8m4 8v-6" />
      </>
    ),
    document: (
      <>
        <path d="M6 3.5h8l4 4V20H6z" />
        <path d="M14 3.5V8h4M9 12h6m-6 3h6m-6 3h4" />
      </>
    ),
  };

  return (
    <svg
      className="tool-card__icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {iconPaths[name]}
    </svg>
  );
};

const ArrowForwardIcon = () => (
  <svg
    className="hero__arrow"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 12h15m-6-6 6 6-6 6" />
  </svg>
);

const Home = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const visibleTools =
    activeFilter === "all"
      ? tools
      : tools.filter((tool) => tool.category === activeFilter);

  return (
    <div className="home-page">
      <main className="home-main">
        <section className="hero" aria-labelledby="home-title">
          <h1 className="hero__title" id="home-title">
            <span className="hero__title-primary">
              The File Compression platform.
            </span>
            <span className="hero__title-muted">
              The fastest way to shrink archives and media.
            </span>
          </h1>

          <div className="hero__details">
            <Link className="hero__action" to="/Compress">
              <span>Compress files</span>
              <ArrowForwardIcon />
            </Link>
            <p className="hero__status">
              ZIP · PDF · PNG · MP4 · MP3 — Browser-local processing
            </p>
          </div>
        </section>

        <section className="tool-section" id="tools" aria-labelledby="tools-title">
          <div className="tool-panel">
            <div className="tool-panel__toolbar">
              <div className="tool-panel__heading">
                <h2 className="tool-panel__title" id="tools-title">
                  ALL COMPRESSION TOOLS
                </h2>
                <span className="tool-panel__hint">— Select a format</span>
              </div>

              {/* Filter buttons expose their selected state to assistive technology. */}
              <div
                className="tool-filters"
                id="formats"
                role="group"
                aria-label="Filter tools by format"
              >
                {filters.map((filter) => (
                  <button
                    className={`tool-filters__button${
                      activeFilter === filter.value
                        ? " tool-filters__button--active"
                        : ""
                    }`}
                    key={filter.value}
                    type="button"
                    aria-pressed={activeFilter === filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="tool-grid">
              {visibleTools.map((tool) => (
                <Link
                  className="tool-card"
                  key={tool.title}
                  to={tool.path}
                  aria-label={`${tool.title}: open compressor`}
                >
                  <div className="tool-card__content">
                    <div className="tool-card__topline">
                      <ToolIcon name={tool.icon} />
                      <span className="tool-card__formats">{tool.formats}</span>
                    </div>
                    <h3 className="tool-card__title">{tool.title}</h3>
                    <p className="tool-card__description">
                      {tool.description}
                    </p>
                  </div>
                  <div className="tool-card__footer">
                    <span className="tool-card__savings">{tool.savings}</span>
                    <span className="tool-card__open">
                      <span>OPEN</span>
                      <ArrowForwardIcon />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="home-footer" id="privacy">
        <div className="home-footer__content">
          <span className="home-footer__brand">
            PACKLY · CLIENT-SIDE FILE COMPRESSION
          </span>
          <div className="home-footer__links">
            <a href="#privacy">PRIVACY</a>
            <a href="#formats">FORMATS</a>
            <span>© 2026 PACKLY</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
