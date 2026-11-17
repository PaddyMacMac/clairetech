import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

const navigationMode = location.protocol === "file:" ? "hash" : "history";

const getCurrentPath = () => {
  if (navigationMode === "hash") {
    const hashPath = location.hash.slice(1);
    return hashPath.startsWith("/") ? hashPath : "/";
  }

  return location.pathname.replace(/\/+$/, "") || "/";
};

const RouterContext = createContext({
  path: "/",
  hash: "",
  navigate: () => {},
});

export const useRouter = () => useContext(RouterContext);

const scrollToPageTop = () => window.scrollTo(0, 0);

const scrollToHashTarget = (hash) => {
  const target = document.getElementById(hash);

  if (!target) {
    return;
  }

  target.focus({ preventScroll: true });
  target.scrollIntoView();
};

export const RouterProvider = ({ children }) => {
  const [path, setPath] = useState(getCurrentPath);
  const [hash, setHash] = useState(location.hash.slice(1));

  useEffect(() => {
    if (
      navigationMode === "history" &&
      hash &&
      !hash.startsWith("/")
    ) {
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

  const navigate = useCallback((nextPath, { replace = false } = {}) => {
    const targetId = nextPath.split("#")[1];
    const currentUrl = navigationMode === "hash"
      ? getCurrentPath()
      : `${getCurrentPath()}${location.hash}`;

    if (targetId && nextPath === currentUrl) {
      window.requestAnimationFrame(() => scrollToHashTarget(targetId));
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

    setPath(nextPath);
    scrollToPageTop();
  }, []);

  return (
    <RouterContext.Provider value={{ path, hash, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

const isModifiedClick = (event) =>
  event.metaKey ||
  event.ctrlKey ||
  event.shiftKey ||
  event.altKey ||
  event.button !== 0;

export const AppLink = ({ to, children, className, onClick, ...linkProps }) => {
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
      aria-current={path.split("#")[0] === to.split("#")[0] ? "page" : undefined}
      onClick={handleClick}
      {...linkProps}
    >
      {children}
    </a>
  );
};
