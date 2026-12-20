import Link from "next/link";
import { Label, Section } from "@/components/home/Primitives";
import PostCover from "@/components/PostCover";
import { POSTS } from "@/lib/posts";

/** The one post the homepage features (owner, 2026-12-17: just the best one). */
const FEATURED_SLUG = "medspa-seo-show-up-locally";

/**
 * Blog strip: one featured article plus a link to the rest. The title,
 * excerpt, category and read time are a server-rendered link, so the copy
 * stays crawlable and readable.
 */
export default function BlogEditorial() {
  const lead = POSTS.find((p) => p.slug === FEATURED_SLUG) ?? POSTS[0];
  if (!lead) return null;

  return (
    <Section background="var(--cream)" labelledBy="blog-heading">
      <div className="rg-container">
        <div
          className="rg-reveal"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "var(--s5)",
            flexWrap: "wrap",
            marginBottom: "var(--s8)",
          }}
        >
          <div>
            <Label>From Our Blog</Label>
            <h2
              id="blog-heading"
              className="rg-display"
              style={{
                fontSize: "var(--fs-h2)",
                color: "var(--navy)",
                margin: "var(--s4) 0 0",
              }}
            >
              Read This First
            </h2>
          </div>
          <Link
            href="/blog"
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: "var(--blue-ink)",
              textDecoration: "none",
              whiteSpace: "nowrap",
            }}
          >
            View all articles <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div>
          <Link
            href={`/blog/${lead.slug}`}
            className="rg-lead-card rg-home-feature"
            style={{
              background: "var(--navy)",
              borderRadius: "var(--r-lg)",
              padding: "clamp(28px, 3.4vw, 48px)",
              textDecoration: "none",
              color: "inherit",
              position: "relative",
              overflow: "hidden",
              minHeight: 280,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                right: "-18%",
                top: "-30%",
                width: "70%",
                aspectRatio: "1",
                background:
                  "radial-gradient(circle, rgba(11,140,235,0.22) 0%, transparent 66%)",
                pointerEvents: "none",
              }}
            />
            <div
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "var(--s7)",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: "var(--font-dm-mono), monospace",
                    fontSize: 10.5,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "var(--blue-on-dark)",
                    marginBottom: "var(--s5)",
                  }}
                >
                  <span
                    style={{
                      background: "rgba(11,140,235,0.16)",
                      border: "1px solid rgba(11,140,235,0.35)",
                      borderRadius: "var(--r-pill)",
                      padding: "6px 12px",
                    }}
                  >
                    Featured
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.45)" }}>
                    {lead.category} · {lead.readMinutes} min read
                  </span>
                </div>
                <h3
                  className="rg-display"
                  style={{
                    fontSize: "clamp(26px, 2.8vw, 40px)",
                    color: "#fff",
                    margin: "0 0 var(--s4)",
                    maxWidth: "20ch",
                  }}
                >
                  {lead.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "rgba(255,255,255,0.62)",
                    lineHeight: 1.7,
                    margin: 0,
                    maxWidth: "52ch",
                  }}
                >
                  {lead.excerpt}
                </p>
              </div>
              <span
                style={{
                  position: "relative",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "var(--blue-on-dark)",
                }}
              >
                Read the guide <span aria-hidden="true">→</span>
              </span>
            </div>
            <span className="rg-home-feature-art">
              <PostCover
                slug={lead.slug}
                category={lead.category}
                sizes="(max-width: 860px) 100vw, 520px"
              />
            </span>
          </Link>
        </div>
      </div>
    </Section>
  );
}
