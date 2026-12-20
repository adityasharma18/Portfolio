import { siteUrl } from "@/data/site";

export default function sitemap() {
  const pages = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.8 },
    { path: "/resume", priority: 0.8 },
    { path: "/contact", priority: 0.6 },
  ];
  return pages.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
