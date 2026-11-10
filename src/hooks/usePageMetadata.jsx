import { useEffect } from "react";

const canonicalSiteUrl = "https://clairetech.uk";

const updateMetaContent = (selector, content) => {
  document.querySelector(selector)?.setAttribute("content", content);
};

const updateCanonicalUrl = (url) => {
  document
    .querySelector('link[rel="canonical"]')
    ?.setAttribute("href", url);
};

export const usePageMetadata = ({ path, title, description }) => {
  useEffect(() => {
    const pageTitle = path === "/" ? title : `${title} | ClaireTech.uk`;
    const canonicalUrl = `${canonicalSiteUrl}${path}`;

    document.title = pageTitle;
    updateMetaContent('meta[name="description"]', description);
    updateMetaContent('meta[property="og:description"]', description);
    updateMetaContent('meta[property="og:title"]', pageTitle);
    updateMetaContent('meta[property="og:url"]', canonicalUrl);
    updateCanonicalUrl(canonicalUrl);
  }, [description, path, title]);
};
