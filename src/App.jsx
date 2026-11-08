import { useRouter } from "./routing/Router.jsx";
import { SkipLink } from "./components/SkipLink.jsx";
import { SiteFooter, SiteHeader } from "./components/SiteNavigation.jsx";
import { usePageMetadata } from "./hooks/usePageMetadata.jsx";
import { getPageForPath } from "./routing/pageRegistry.jsx";

const App = () => {
  const { path } = useRouter();
  const currentPage = getPageForPath(path);
  const PageComponent = currentPage.component;

  usePageMetadata({ path, ...currentPage });

  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex="-1">
        <PageComponent />
      </main>
      <SiteFooter />
    </>
  );
};

export default App;
