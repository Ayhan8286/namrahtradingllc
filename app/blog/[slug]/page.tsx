import React from "react";
import { Metadata } from "next";
import NextImage from "next/image";
import { Calendar, User, ArrowLeft, Clock } from "lucide-react";
import { POST_DETAILS } from "@/lib/blog";
import { pageMeta } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";

export async function generateStaticParams() {
  return Object.keys(POST_DETAILS).map((slug) => ({
    slug: slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const post = POST_DETAILS[resolvedParams.slug as keyof typeof POST_DETAILS];
  if (!post) {
    return {
      title: "Blog Post",
    };
  }
  return pageMeta(`blog/${resolvedParams.slug}`, post.title, post.excerpt);
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const post = POST_DETAILS[resolvedParams.slug as keyof typeof POST_DETAILS];

  if (!post) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Post Not Found</h1>
          <p className="text-foreground/40 mb-8">The slug &quot;{resolvedParams.slug}&quot; does not exist.</p>
          <a href="/blog" className="text-gold hover:underline">Back to Blog</a>
        </div>
      </main>
    );
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image.startsWith("http") ? post.image : `https://namrahtradingllc.com${post.image}`,
    "datePublished": `${post.dateIso}T08:00:00Z`,
    "dateModified": `${post.dateIso}T08:00:00Z`,
    "author": {
      "@type": "Person",
      "name": post.author,
      "jobTitle": "Namrah Trading Specialist"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Namrah Trading LLC",
      "logo": {
        "@type": "ImageObject",
        "url": "https://namrahtradingllc.com/assets/logo.png"
      }
    }
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <BreadcrumbSchema 
        items={[
          { name: "Blog", item: "blog" },
          { name: post.title, item: `blog/${post.slug}` }
        ]} 
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Hero Header */}
      <section className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <NextImage 
            src={post.image} 
            alt={post.title} 
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-6 md:p-20 z-10">
          <div className="max-w-4xl">
            <a href="/blog" className="inline-flex items-center gap-2 text-gold font-bold text-xs uppercase tracking-widest mb-8 hover:text-white transition-colors">
              <ArrowLeft size={16} /> Back to Insights
            </a>
            <div className="flex items-center gap-6 mb-6">
              <span className="bg-gold text-background px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest">
                {post.category}
              </span>
              <div className="flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-widest">
                <Calendar size={14} /> {post.date}
              </div>
              <div className="flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-widest">
                <Clock size={14} /> {post.readTime}
              </div>
            </div>
            <h1 className="font-display font-black text-3xl md:text-6xl text-white leading-tight uppercase">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <article className="max-w-3xl mx-auto px-6 py-20">
        <div className="flex items-center gap-4 mb-12 pb-8 border-b border-white/5">
          <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold">
            <User size={24} />
          </div>
          <div>
            <p className="text-white font-bold text-sm">{post.author}</p>
            <p className="text-foreground/40 text-xs">Namrah Trading Specialist</p>
          </div>
        </div>

        <div className="prose prose-invert prose-gold max-w-none">
          {post.content.split('\n').map((line, idx) => {
            const trimmed = line.trim();
            if (!trimmed) return <div key={idx} className="h-6" />;
            
            // Refined text cleaning
            const cleanText = trimmed
              .replace(/^[#\s*>-]+/, '') 
              .replace(/\*\*/g, '')      
              .replace(/\[\s\]/g, '•'); 

            // Parse markdown links [text](url) to HTML links
            const htmlContent = cleanText.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-gold hover:underline font-semibold">$1</a>');

            // Intelligent header detection
            const isHeader = (trimmed.length < 100 && !trimmed.endsWith('.') && !trimmed.endsWith(':')) || 
                           /^\d+\./.test(trimmed) || 
                           ['Conclusion', 'Summary', 'Outlook', 'Verdict'].some(h => trimmed.startsWith(h));

            if (isHeader) {
              return (
                <h2 key={idx} className="text-white font-display font-black text-xl md:text-2xl mt-12 mb-6 uppercase tracking-tight" dangerouslySetInnerHTML={{ __html: htmlContent }} />
              );
            }

            const isListItem = trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.includes(': ');

            return (
              <p 
                key={idx} 
                className={`text-foreground/70 text-lg leading-relaxed mb-6 ${isListItem ? 'pl-6 border-l-2 border-gold/30' : ''}`}
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            );
          })}
        </div>

        <div className="mt-20 p-8 glass-surface rounded-none border border-gold/20 text-center">
          <h3 className="font-display font-bold text-xl mb-4">Want to discuss these insights?</h3>
          <p className="text-foreground/50 text-sm mb-8">Our advisors are ready to help you navigate the Saudi market.</p>
          <a 
            href="/contact"
            className="inline-block btn-premium-solid px-10 py-4 rounded-none font-display font-black text-xs uppercase tracking-widest"
          >
            Contact Specialist
          </a>
        </div>
      </article>
    </main>
  );
}
