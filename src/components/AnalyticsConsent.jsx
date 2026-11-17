import { Icon } from "./SiteComponents.jsx";
import { useEffect, useRef, useState } from "react";
import { getRouteSeo } from "../data/seo.jsx";
import { AppLink } from "../routing/Router.jsx";

const MEASUREMENT_ID = "G-H1DK1DMK8W";
const STORAGE_KEY = "clairetech-analytics-consent";
const SETTINGS_EVENT = "clairetech:cookie-settings";
const isAnalyticsHost = () =>
  import.meta.env.MODE === "test" ||
  window.location.hostname === "clairetech.uk" ||
  window.location.hostname === "www.clairetech.uk";

export const trackEnquiry = () => {
  if (!isAnalyticsHost() || window["ga-disable-" + MEASUREMENT_ID]) return;
  window.gtag?.("event", "generate_lead");
};

const reloadPage = () => window.location.reload();

const removeAnalyticsCookies = () => {
  const domains = window.location.hostname.split(".");
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    for (let index = 0; index < domains.length - 1; index += 1) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${domains.slice(index).join(".")}; SameSite=Lax`;
    }
  }
};

const AnalyticsConsent = ({ path, reload = reloadPage }) => {
  const [consent, setConsent] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);
  const lastPath = useRef(null);

  useEffect(() => {
    const openSettings = () => setSettingsOpen(true);
    window.addEventListener(SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(SETTINGS_EVENT, openSettings);
  }, []);

  useEffect(() => {
    if (!isAnalyticsHost()) return;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      setConsent(saved === "accepted" || saved === "rejected" ? saved : null);
      setSettingsOpen(saved !== "accepted" && saved !== "rejected");
    } catch {
      setError("Cookie settings are unavailable because browser storage is blocked.");
      setSettingsOpen(true);
    }
  }, []);

  useEffect(() => {
    const handleStorage = (event) => {
      if (!isAnalyticsHost() || event.key !== STORAGE_KEY) return;
      if (consent === "accepted" && event.newValue !== "accepted") {
        window[`ga-disable-${MEASUREMENT_ID}`] = true;
        removeAnalyticsCookies();
        reload();
      } else if (event.newValue === "accepted" || event.newValue === "rejected") {
        setConsent(event.newValue);
        setSettingsOpen(false);
      } else {
        setConsent(null);
        setSettingsOpen(true);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [consent, reload]);

  useEffect(() => {
    if (!isAnalyticsHost() || consent !== "accepted") return;
    if (!started.current) {
      started.current = true;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", MEASUREMENT_ID, { send_page_view: false });
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
      script.onerror = () => setError("Analytics could not be loaded.");
      document.head.appendChild(script);
    }
    if (path && getRouteSeo(path) && lastPath.current !== path) {
      const previousPage = lastPath.current;
      lastPath.current = path;
      window.gtag("event", "page_view", {
        page_location: `${window.location.origin}${path}`,
        page_referrer: previousPage ? window.location.origin + previousPage : document.referrer,
        page_title: getRouteSeo(path)?.title || "Page not found | ClaireTech.uk",
      });
    }
  }, [consent, path]);

  const choose = (choice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      if (choice === "rejected") {
        window[`ga-disable-${MEASUREMENT_ID}`] = true;
        removeAnalyticsCookies();
        lastPath.current = null;
        setConsent("rejected");
      }
      setError(
        "Your choice could not be saved. Analytics is disabled for this visit if you rejected it, but your choice may not persist after reloading.",
      );
      return;
    }

    setError("");
    setSettingsOpen(false);
    if (choice === "accepted") window[`ga-disable-${MEASUREMENT_ID}`] = false;
    if (choice === "rejected" && started.current) {
      window[`ga-disable-${MEASUREMENT_ID}`] = true;
      removeAnalyticsCookies();
      reload();
      return;
    }
    setConsent(choice);
  };

  if (!settingsOpen && !error) return null;

  if (!isAnalyticsHost()) {
    return (
      <aside className="cookie-notice" aria-label="Analytics cookie settings">
        <p>Analytics is disabled in this preview.</p>
        <button type="button" className="btn site-button" onClick={() => setSettingsOpen(false)}>
          <Icon name="close" /> Close
        </button>
      </aside>
    );
  }

  return (
    <aside className="cookie-notice" aria-label="Analytics cookie settings">
      {settingsOpen && (
        <>
          <strong>Analytics cookies</strong>
          <p>
            With your permission, Google Analytics helps us understand how the site is used. You can
            accept or reject analytics cookies and change your choice at any time.{" "}
            <AppLink to="/privacy">Privacy information</AppLink>.
          </p>
          <div className="cookie-actions d-flex flex-wrap">
            <button type="button" className="btn site-button" onClick={() => choose("accepted")}>
              <Icon name="check" /> Accept analytics
            </button>
            <button type="button" className="btn site-button" onClick={() => choose("rejected")}>
              <Icon name="close" /> Reject analytics
            </button>
          </div>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </aside>
  );
};

export default AnalyticsConsent;
