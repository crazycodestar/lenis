import { useState, type MouseEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { blogPosts, type BlogPost } from "@/data/blog-posts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog")({
  component: BlogPage,
});

const categories = [
  "All",
  ...Array.from(new Set(blogPosts.map((post) => post.category))),
];

type CursorPosition = {
  x: number;
  y: number;
};

function BlogPostListItem({ post }: { post: BlogPost }) {
  const reduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const [cursor, setCursor] = useState<CursorPosition>({ x: 0, y: 0 });

  const updateCursor = (event: MouseEvent<HTMLAnchorElement>) => {
    setCursor({ x: event.clientX, y: event.clientY });
  };

  return (
    <>
      <a
        href={post.href}
        className="group relative bg-background grid grid-cols-[1fr_200px_100px] items-center gap-4 p-4 transition-colors hover:bg-muted/50"
        onMouseEnter={(event) => {
          setIsHovered(true);
          updateCursor(event);
        }}
        onMouseMove={updateCursor}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div>
          <h2 className="font-medium tracking-normal text-pretty text-foreground">
            {post.title}
          </h2>
          <p className="text-muted-foreground leading-relaxed truncate">
            {post.excerpt}
          </p>
        </div>
        <span className="text-muted-foreground text-sm">{post.category}</span>
        <time className="text-muted-foreground text-sm" dateTime={post.date}>
          {post.date}
        </time>
      </a>

      <AnimatePresence>
        {isHovered && (
          <motion.div
            key={`${post.title}-preview`}
            aria-hidden
            className="pointer-events-none fixed z-50 hidden size-48 overflow-hidden rounded-lg border bg-muted shadow-lg md:block"
            style={{
              left: cursor.x + 20,
              top: cursor.y - 96,
            }}
            initial={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 12, filter: "blur(10px)" }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, filter: "blur(8px)" }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const featuredPosts = blogPosts.slice(0, 3);
  const rest = blogPosts.slice(3);

  const filteredPosts =
    activeCategory === "All"
      ? rest
      : blogPosts.filter((post) => post.category === activeCategory);

  return (
    <Section>
      <SectionContent className="flex flex-col gap-12 px-0 pb-0">
        <div className="px-6">
          <h1 className="mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
            Blog
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl">
            Insights on AI prospecting, outreach, and building a sharper sales
            motion.
          </p>
        </div>

        <div className="bg-border grid gap-px border-t">
          <div className="bg-border grid gap-px sm:grid-cols-3">
            {featuredPosts.map((post) => (
              <a
                key={post.title}
                href={post.href}
                className="group bg-background flex flex-col gap-4 p-6 transition-colors hover:bg-muted/50"
              >
                <div className="min-h-40 rounded-lg bg-muted" />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={post.date}>{post.date}</time>
                </div>
                <h2 className="text-xl font-medium tracking-normal text-pretty text-foreground">
                  {post.title}
                </h2>
                <p className="line-clamp-2 text-muted-foreground text-base leading-relaxed">
                  {post.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-foreground">
                  Read more
                  <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>

          <div className="bg-background flex flex-wrap gap-1 px-4 py-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors",
                  activeCategory === category
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                )}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="bg-border flex flex-col gap-px">
            {filteredPosts.length === 0 ? (
              <p className="bg-background px-4 py-10 text-sm text-muted-foreground">
                No posts in this category yet.
              </p>
            ) : (
              filteredPosts.map((post) => (
                <BlogPostListItem key={post.title} post={post} />
              ))
            )}
          </div>
        </div>
      </SectionContent>
    </Section>
  );
}
