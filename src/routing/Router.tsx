type RouterState = Readonly<{
  path: string;
  hash: string;
  isPhone: boolean;
  navigationKey: number;
  navigate: (path: string, options?: { replace?: boolean }) => void;
}>;
import { createContext, useCallback, useContext, useEffect, useState } from "react";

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

const RouterContext = createContext<RouterState>({
  path: "/",
  hash: "",
  isPhone: false,
  navigationKey: 0,
  navigate: () => {},
});

export const useRouter = () => useContext(RouterContext);

export const pathWithoutHash = (path: string) => path.split("#")[0];

const scrollToPageTop = () => window.scrollTo(0, 0);

const scrollToHashTarget = (hash: string) => {
  const target = document.getElementById(hash);

  if (!target) {
    return;
  }

  target.focus({ preventScroll: true });
  target.scrollIntoView();
};

export const RouterProvider = ({
  children,
  initialPath,
}: React.PropsWithChildren<{ initialPath?: string }>) => {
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
    if (navigationMode === "history" && hash && !hash.startsWith("/")) {
      window.requestAnimationFrame(() => scrollToHashTarget(hash));
    }
  }, []);

  useEffect(() => {
    const handlePageHistoryChange = () => {
      setPath(getCurrentPath());
      const currentHash = location.hash.slice(1);
      setHash(currentHash);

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

      if (location.hash.slice(1).startsWith("/")) {
        scrollToPageTop();
      }
    };

    window.addEventListener("popstate", handlePageHistoryChange);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("popstate", handlePageHistoryChange);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const navigate = useCallback(
    (nextPath: string, { replace = false } = {}) => {
      const targetId = nextPath.split("#")[1];
      const currentUrl =
        navigationMode === "hash" ? getCurrentPath() : `${getCurrentPath()}${location.hash}`;

      if (nextPath === currentUrl && (targetId || isPhone)) {
        setNavigationKey((key) => key + 1);
        window.requestAnimationFrame(() => {
          if (targetId) scrollToHashTarget(targetId);
          else scrollToPageTop();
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

      setPath(pathWithoutHash(nextPath));
      if (targetId) window.requestAnimationFrame(() => scrollToHashTarget(targetId));
      else scrollToPageTop();
    },
    [isPhone],
  );

  return (
    <RouterContext.Provider value={{ path, hash, isPhone, navigationKey, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

const isModifiedClick = (event: React.MouseEvent<HTMLAnchorElement>) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

export const AppLink = ({
  to,
  children,
  className,
  onClick,
  trackCurrent = false,
  ...linkProps
}: React.ComponentPropsWithoutRef<"a"> & { to: string; trackCurrent?: boolean }) => {
  const { path, navigate } = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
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
      aria-current={
        trackCurrent && pathWithoutHash(path) === pathWithoutHash(to) ? "page" : undefined
      }
      onClick={handleClick}
      {...linkProps}
    >
      {children}
    </a>
  );
};
