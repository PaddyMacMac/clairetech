import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { mobileSectionIds } from "./mobileSections.js";

// The prerender step renders pages in Node, where there is no `window`.
const hasBrowser = typeof window !== "undefined";
const navigationMode = hasBrowser && location.protocol === "file:" ? "hash" : "history";

const getCurrentPath = () => {
  if (!hasBrowser) {
    return "/";
  }

  if (navigationMode === "hash") {
    const hashPath = location.hash.slice(1);
    return hashPath.startsWith("/") ? hashPath : "/";
  }

  return location.pathname.replace(/\/+$/, "") || "/";
};

const RouterContext = createContext({
  path: "/",
  hash: "",
  isPhone: false,
  navigate: () => {},
});

export const useRouter = () => useContext(RouterContext);

const PageScopeContext = createContext(null);
export const PageScope = PageScopeContext.Provider;
export const usePageScope = () => useContext(PageScopeContext);

const scrollToPageTop = () => window.scrollTo(0, 0);

const scrollToHashTarget = (hash) => {
  const target = document.getElementById(hash);

  if (!target) {
    return;
  }

  target.focus({ preventScroll: true });
  target.scrollIntoView();
};

const scrollToPhoneDestination = (path, hash) => {
  const sectionId = mobileSectionIds[path.split("#")[0]];
  if (!sectionId) return false;
  const targetHash = path.split("#")[1] || hash;

  if (targetHash && !targetHash.startsWith("/")) {
    const target = document.getElementById(targetHash);
    if (target && document.getElementById(sectionId)?.contains(target)) {
      scrollToHashTarget(targetHash);
      return true;
    }
    if (path.split("#")[0] === "/contact") return true;
  }
  scrollToHashTarget(sectionId);
  return true;
};

export const RouterProvider = ({ children, initialPath }) => {
  const [path, setPath] = useState(() => initialPath ?? getCurrentPath());
  const [hash, setHash] = useState(() =>
    hasBrowser && initialPath === undefined ? location.hash.slice(1) : "",
  );
  const [isPhone, setIsPhone] = useState(false);
  const [navigationKey, setNavigationKey] = useState(0);

  useEffect(() => {
    const media = window.matchMedia?.("(max-width: 767.98px)");
    if (!media) return undefined;
    const update = () => setIsPhone(media.matches);
    update();
    media.addEventListener?.("change", update);
    return () => media.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    if (!isPhone) return undefined;
    const frame = window.requestAnimationFrame(() => scrollToPhoneDestination(path, hash));
    return () => window.cancelAnimationFrame(frame);
  }, [isPhone, path, hash]);

  useEffect(() => {
    if (
      window.matchMedia?.("(max-width: 767.98px)").matches &&
      mobileSectionIds[path.split("#")[0]]
    ) {
      return;
    }
    if (navigationMode === "history" && hash && !hash.startsWith("/")) {
      window.requestAnimationFrame(() => scrollToHashTarget(hash));
    }
  }, []);

  useEffect(() => {
    const handlePageHistoryChange = () => {
      setPath(getCurrentPath());
      const currentHash = location.hash.slice(1);
      setHash(currentHash);

      if (isPhone && mobileSectionIds[getCurrentPath().split("#")[0]]) {
        return;
      }
      if (currentHash && !currentHash.startsWith("/")) {
        window.requestAnimationFrame(() => scrollToHashTarget(currentHash));
      } else {
        scrollToPageTop();
      }
    };

    const handleHashChange = () => {
      setHash(location.hash.slice(1));

      if (navigationMode !== "hash") {
        return;
      }

      const nextPath = getCurrentPath();
      setPath(nextPath);

      if (
        location.hash.slice(1).startsWith("/") &&
        !(isPhone && mobileSectionIds[nextPath.split("#")[0]])
      ) {
        scrollToPageTop();
      }
    };

    window.addEventListener("popstate", handlePageHistoryChange);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("popstate", handlePageHistoryChange);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [isPhone]);

  const navigate = useCallback(
    (nextPath, { replace = false } = {}) => {
      const targetId = nextPath.split("#")[1];
      const currentUrl =
        navigationMode === "hash" ? getCurrentPath() : `${getCurrentPath()}${location.hash}`;

      if (nextPath === currentUrl && (targetId || isPhone)) {
        setNavigationKey((key) => key + 1);
        window.requestAnimationFrame(() => {
          if (isPhone && scrollToPhoneDestination(nextPath.split("#")[0], targetId)) return;
          if (targetId) scrollToHashTarget(targetId);
        });
        return;
      }

      if (navigationMode === "hash") {
        if (replace) {
          location.replace(`#${nextPath}`);
        } else {
          location.hash = nextPath;
        }
        return;
      }

      if (navigationMode === "history") {
        history[replace ? "replaceState" : "pushState"]({}, "", nextPath);
        setHash(location.hash.slice(1));
      }

      setPath(nextPath.split("#")[0]);
      if (!isPhone || !mobileSectionIds[nextPath.split("#")[0]]) {
        if (targetId) window.requestAnimationFrame(() => scrollToHashTarget(targetId));
        else scrollToPageTop();
      }
    },
    [isPhone],
  );

  return (
    <RouterContext.Provider value={{ path, hash, isPhone, navigationKey, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

const isModifiedClick = (event) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

export const AppLink = ({
  to,
  children,
  className,
  onClick,
  trackCurrent = false,
  ...linkProps
}) => {
  const { path, navigate } = useRouter();

  const handleClick = (event) => {
    if (event.defaultPrevented || isModifiedClick(event)) {
      return;
    }

    event.preventDefault();
    onClick?.(event);
    navigate(to);
  };

  return (
    <a
      href={navigationMode === "history" ? to : `#${to}`}
      className={className}
      aria-current={trackCurrent && path.split("#")[0] === to.split("#")[0] ? "page" : undefined}
      onClick={handleClick}
      {...linkProps}
    >
      {children}
    </a>
  );
};
