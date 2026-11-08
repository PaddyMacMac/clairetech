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
    return location.hash.slice(1) || "/";
  }

  return location.pathname.replace(/\/+$/, "") || "/";
};

const RouterContext = createContext({
  path: "/",
  navigate: () => {},
});

export const useRouter = () => useContext(RouterContext);

const scrollToPageTop = () => window.scrollTo(0, 0);

export const RouterProvider = ({ children }) => {
  const [path, setPath] = useState(getCurrentPath);

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(getCurrentPath());
      scrollToPageTop();
    };

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);

    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, []);

  const navigate = useCallback((nextPath) => {
    if (navigationMode === "hash") {
      location.hash = nextPath;
      return;
    }

    if (navigationMode === "history") {
      history.pushState({}, "", nextPath);
    }

    setPath(nextPath);
    scrollToPageTop();
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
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
      aria-current={path === to ? "page" : undefined}
      onClick={handleClick}
      {...linkProps}
    >
      {children}
    </a>
  );
};
