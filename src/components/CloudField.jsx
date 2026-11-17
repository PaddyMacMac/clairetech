import { useEffect, useRef, useState } from "react";
import pauseIcon from "bootstrap-icons/icons/pause.svg?raw";
import playIcon from "bootstrap-icons/icons/play.svg?raw";

const reducedMotionPreference = "(prefers-reduced-motion: reduce)";

const CloudField = ({ children }) => {
  const videoRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  // Starts false so the server HTML and the first browser render match;
  // the effect below applies the visitor's real preference straight away.
  const [reduceMotion, setReduceMotion] = useState(false);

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

    const prefersReducedMotion = window.matchMedia?.(
      reducedMotionPreference,
    ).matches;

    if (prefersReducedMotion && !reduceMotion) {
      setReduceMotion(true);
    }

    // React leaves "muted" out of server-rendered HTML, and browsers only
    // autoplay muted video, so set it directly before playing.
    video.defaultMuted = true;
    video.muted = true;

    if (paused || reduceMotion || prefersReducedMotion) {
      video.pause();
      return undefined;
    }

    let cancelled = false;

    video.play()?.catch(() => {
      if (!cancelled) {
        setPaused(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [paused, reduceMotion]);

  const control = !reduceMotion && (
    <button
      type="button"
      className="motion-control btn btn-light"
      onClick={() => setPaused((isPaused) => !isPaused)}
      aria-label={
        paused ? "Play background animation" : "Pause background animation"
      }
      aria-pressed={paused}
    >
      <span
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: paused ? playIcon : pauseIcon }}
      />
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );

  return (
    <>
      <div
        className="smoke-film"
        aria-hidden="true"
        style={reduceMotion
          ? { background: "center / cover url('/assets/motion/lava-colour-poster.jpg')" }
          : undefined}
      >
        {!reduceMotion && (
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
            <source
              src="/assets/motion/ink-pour.mp4?v=faststart-1"
              type="video/mp4"
            />
          </video>
        )}
        <div className="smoke-shade" />
      </div>
      {children ? children(control) : control}
    </>
  );
};

export default CloudField;
