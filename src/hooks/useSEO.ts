import { useEffect } from "react";

const BASE_URL = "https://tushal.site";
const DEFAULT_OG_IMAGE = `${BASE_URL}/avtar.webp`;
const TWITTER_HANDLE = "@pandeYtushal";
const SITE_NAME = "Tushal Anand — Portfolio";

interface SEOMeta {
  title: string;
  description: string;
  canonical: string;
  ogImage?: string;
  imageAlt?: string;
  ogType?: string;
  noindex?: boolean;
}

export function useSEO({
  title,
  description,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
  imageAlt = "Tushal Anand",
  ogType = "website",
  noindex = false,
}: SEOMeta) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector<HTMLMetaElement>(selector);
      if (!el) {
        el = document.createElement("meta");
        const [attrName, attrVal] = attr.split("=");
        el.setAttribute(attrName.trim(), attrVal?.replace(/"/g, "").trim() ?? "");
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    setMeta('meta[name="description"]', 'name="description"', description);
    setMeta(
      'meta[name="robots"]',
      'name="robots"',
      noindex
        ? "noindex, nofollow"
        : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"
    );

    setLink("canonical", canonical);

    setMeta('meta[property="og:type"]', 'property="og:type"', ogType);
    setMeta('meta[property="og:url"]', 'property="og:url"', canonical);
    setMeta('meta[property="og:title"]', 'property="og:title"', title);
    setMeta('meta[property="og:description"]', 'property="og:description"', description);
    setMeta('meta[property="og:image"]', 'property="og:image"', ogImage);
    setMeta('meta[property="og:image:alt"]', 'property="og:image:alt"', imageAlt);
    setMeta('meta[name="twitter:image:alt"]', 'name="twitter:image:alt"', imageAlt);
    setMeta('meta[name="title"]', 'name="title"', title);
    setMeta('meta[property="og:site_name"]', 'property="og:site_name"', SITE_NAME);

    setMeta('meta[name="twitter:card"]', 'name="twitter:card"', "summary_large_image");
    setMeta('meta[name="twitter:url"]', 'name="twitter:url"', canonical);
    setMeta('meta[name="twitter:title"]', 'name="twitter:title"', title);
    setMeta('meta[name="twitter:description"]', 'name="twitter:description"', description);
    setMeta('meta[name="twitter:image"]', 'name="twitter:image"', ogImage);
    setMeta('meta[name="twitter:creator"]', 'name="twitter:creator"', TWITTER_HANDLE);
    setMeta('meta[name="twitter:site"]', 'name="twitter:site"', TWITTER_HANDLE);

    return () => {
      document.title = SITE_NAME;
    };
  }, [title, description, canonical, ogImage, imageAlt, ogType, noindex]);
}

export { BASE_URL };

