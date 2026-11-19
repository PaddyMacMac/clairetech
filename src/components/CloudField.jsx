import { useEffect, useRef, useState } from "react";

const reducedMotionPreference = "(prefers-reduced-motion: reduce)";

const CloudField = ({ children, desktopOnly = false }) => {
  const [desktop, setDesktop] = useState(false);
  const motionAllowed = !desktopOnly || desktop;
  const videoRef = useRef(null);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  // Starts false so the server HTML and the first browser render match;
  // the effect below applies the visitor's real preference straight away.
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    if (!desktopOnly) return;
    const viewport = window.matchMedia?.("(min-width: 768px)");
    if (!viewport) return;
    const update = () => setDesktop(viewport.matches);
    update();
    viewport.addEventListener?.("change", update);
    return () => viewport.removeEventListener?.("change", update);
  }, [desktopOnly]);

  useEffect(() => {
    const media = window.matchMedia?.(reducedMotionPreference);

    if (!media) {
      return undefined;
    }

    const updatePreference = () => setReduceMotion(media.matches);

    updatePreference();
    media.addEventListener("change", updatePreference);

    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia?.(reducedMotionPreference).matches;

    if (prefersReducedMotion && !reduceMotion) {
      setReduceMotion(true);
    }

    // React leaves "muted" out of server-rendered HTML, and browsers only
    // autoplay muted video, so set it directly before playing.
    video.defaultMuted = true;
    video.muted = true;

    if (reduceMotion || prefersReducedMotion) {
      video.pause();
      return undefined;
    }

    let cancelled = false;

    video.play()?.catch(() => {
      if (!cancelled) {
        setPlaybackFailed(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [reduceMotion, motionAllowed, playbackFailed]);

  return (
    <>
      <div
        className="smoke-film"
        aria-hidden="true"
        style={
          !motionAllowed || reduceMotion || playbackFailed
            ? { background: "center / cover url('/assets/motion/lava-colour-poster.jpg')" }
            : undefined
        }
      >
        {motionAllowed && !reduceMotion && !playbackFailed && (
          <video
            ref={videoRef}
            muted
            suppressHydrationWarning
            loop
            playsInline
            preload="auto"
            onLoadedData={() => setVideoReady(true)}
            style={{
              opacity: videoReady ? 1 : 0,
              transition: "opacity .6s ease",
            }}
          >
            <source
              src="/assets/motion/ink-pour-mobile.mp4?v=1"
              media="(max-width: 800px)"
              type="video/mp4"
            />
            <source src="/assets/motion/ink-pour.mp4?v=faststart-1" type="video/mp4" />
          </video>
        )}
        <div className="smoke-shade" />
      </div>
      {children}
    </>
  );
};

export default CloudField;
