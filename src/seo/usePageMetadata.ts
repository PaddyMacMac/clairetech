import { useEffect } from "react";
import { canonicalFor, getRouteSeo } from "./seo.ts";

const updateMetaContent = (selector: string, content: string) => {
  document.querySelector(selector)?.setAttribute("content", content);
};

// The prerendered HTML already carries the right tags for each page. This
// keeps them correct while visitors move between pages without a reload.
export const usePageMetadata = ({ path }: { path: string }) => {
  useEffect(() => {
    const seo = getRouteSeo(path);

    if (!seo) {
      document.title = "Page not found | ClaireTech.uk";
      return;
    }

    const canonicalUrl = canonicalFor(path);

    document.title = seo.title;
    updateMetaContent('meta[name="description"]', seo.description);
    updateMetaContent('meta[property="og:title"]', seo.title);
    updateMetaContent('meta[property="og:description"]', seo.description);
    updateMetaContent('meta[property="og:url"]', canonicalUrl);
    updateMetaContent('meta[name="twitter:title"]', seo.title);
    updateMetaContent('meta[name="twitter:description"]', seo.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonicalUrl);
    document
      .querySelector('link[rel="alternate"][hreflang="en-GB"]')
      ?.setAttribute("href", canonicalUrl);
  }, [path]);
};
