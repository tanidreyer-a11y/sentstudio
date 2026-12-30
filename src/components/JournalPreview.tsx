import { Link } from "react-router-dom";
import { getPublishedPosts } from "@/lib/blog";

const JournalPreview = () => {
  const posts = getPublishedPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="bg-background px-5 pb-20 pt-4 md:px-10 md:pb-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="type-title text-foreground">From the <span className="italic gold-text">journal</span></h2>
          <Link to="/blog" className="inline-flex min-h-11 items-center border-b border-primary/50 text-sm text-gold-light transition-colors hover:border-primary">All articles</Link>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="group block">
              {post.cover && (
                <div className="mb-4 overflow-hidden">
                  <img
                    src={post.cover}
                    alt={post.coverAlt ?? post.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              {post.readingTime && (
                <p className="mb-2 text-sm text-muted-foreground">{post.readingTime}</p>
              )}
              <h3 className="font-display text-2xl leading-snug text-foreground transition-colors group-hover:text-gold-light">
                <span className="title-line">{post.title}</span>
              </h3>
              <p className="mt-2 font-body text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JournalPreview;