export interface AINewsItem {
  id: string;
  title: string;
  url: string;
  sourceName: string;
  publishedLabel: string;
}

export interface AINewsFeed {
  items: AINewsItem[];
  source: "live" | "fallback";
}

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;|&apos;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .trim();
}

function formatShortDate(pubDate?: string): string {
  if (!pubDate) return "Last 30d";
  const parsed = new Date(pubDate);
  if (Number.isNaN(parsed.getTime())) return "Last 30d";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

function parseRssItems(xml: string, defaultSource: string, limit = 5): AINewsItem[] {
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) ?? [];
  const items: AINewsItem[] = [];

  for (const raw of itemMatches) {
    if (items.length >= limit) break;
    const titleMatch = raw.match(/<title>([\s\S]*?)<\/title>/i);
    const linkMatch = raw.match(/<link>([\s\S]*?)<\/link>/i);
    const pubDateMatch = raw.match(/<pubDate>([\s\S]*?)<\/pubDate>/i);
    const sourceMatch = raw.match(/<source[^>]*>([\s\S]*?)<\/source>/i);

    const sourceName = sourceMatch
      ? decodeXmlEntities(sourceMatch[1])
      : defaultSource;
    let title = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
    const url = linkMatch ? decodeXmlEntities(linkMatch[1]) : "";
    if (!title || !url.startsWith("http")) continue;

    // Google News appends " - Publisher" to titles; strip duplicate suffix
    const suffix = ` - ${sourceName}`;
    if (title.endsWith(suffix)) {
      title = title.slice(0, -suffix.length).trim();
    }

    items.push({
      id: `${defaultSource}-${items.length}-${url.slice(-16)}`,
      title,
      url,
      sourceName,
      publishedLabel: formatShortDate(pubDateMatch?.[1]),
    });
  }

  return items;
}

const FALLBACK_ITEMS: AINewsItem[] = [
  {
    id: "fallback-tc-ai",
    title: "Top Artificial Intelligence stories, launches, and industry updates",
    url: "https://techcrunch.com/category/artificial-intelligence/",
    sourceName: "TechCrunch AI",
    publishedLabel: "Last 30d",
  },
  {
    id: "fallback-verge-ai",
    title: "AI tools, creative models, and everyday assistants making headlines",
    url: "https://www.theverge.com/ai-artificial-intelligence",
    sourceName: "The Verge AI",
    publishedLabel: "Last 30d",
  },
  {
    id: "fallback-mit-ai",
    title: "AI research breakthroughs, real-world adoption, and policy coverage",
    url: "https://www.technologyreview.com/topic/artificial-intelligence/",
    sourceName: "MIT Tech Review",
    publishedLabel: "Last 30d",
  },
  {
    id: "fallback-ars-ai",
    title: "Deep dives on new AI models, hardware, and creative generation tools",
    url: "https://arstechnica.com/ai/",
    sourceName: "Ars Technica",
    publishedLabel: "Last 30d",
  },
  {
    id: "fallback-reuters-ai",
    title: "Global AI business, startups, and major model announcements",
    url: "https://www.reuters.com/technology/artificial-intelligence/",
    sourceName: "Reuters AI",
    publishedLabel: "Last 30d",
  },
];

/**
 * Fetches 5 top AI news articles from across the web over the last 30 days.
 * Prioritizes Google News AI top stories (when:30d), with TechCrunch AI & curated fallbacks.
 */
export async function getWeeklyAINews(): Promise<AINewsFeed> {
  const feeds = [
    {
      url: "https://news.google.com/rss/search?q=artificial+intelligence+AI+when:30d&hl=en-US&gl=US&ceid=US:en",
      source: "Google News",
    },
    {
      url: "https://techcrunch.com/category/artificial-intelligence/feed/",
      source: "TechCrunch",
    },
  ];

  for (const feed of feeds) {
    try {
      const res = await fetch(feed.url, {
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; PortfolioBot/1.0)",
        },
      });

      if (!res.ok) continue;
      const xml = await res.text();
      const items = parseRssItems(xml, feed.source, 5);
      if (items.length > 0) {
        return { items, source: "live" };
      }
    } catch {
      // Try next feed
    }
  }

  return { items: FALLBACK_ITEMS, source: "fallback" };
}
