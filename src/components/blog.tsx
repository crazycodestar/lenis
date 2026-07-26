import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/blog-posts";

export function Blog() {
  const posts = blogPosts.slice(0, 3);

  return (
    <Section>
      <SectionContent className="flex flex-col gap-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="mb-1 text-2xl font-medium tracking-normal text-pretty text-foreground sm:text-3xl">
              From the blog
            </h2>
            <p className="text-muted-foreground text-xl max-w-2xl">
              Insights on AI prospecting, outreach, and building a sharper sales
              motion.
            </p>
          </div>
          <Button
            variant="ghost"
            className="w-fit -ml-2 text-foreground"
            nativeButton={false}
            render={<Link to="/blog" />}
          >
            View all posts <ArrowRightIcon />
          </Button>
        </div>

        <div className="bg-border grid gap-px border sm:grid-cols-3">
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              className="group bg-background flex flex-col gap-4 p-6 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.date}>{post.date}</time>
              </div>
              <h3 className="text-xl font-medium tracking-normal text-pretty text-foreground transition-colors group-hover:text-foreground/80">
                {post.title}
              </h3>
              <p className="text-muted-foreground text-base leading-relaxed">
                {post.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-foreground">
                Read more
                <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </SectionContent>
    </Section>
  );
}
