import { useEffect, useRef, useState } from "react";

const reducedMotionPreference = "(prefers-reduced-motion: reduce)";

const InkAnimation = () => {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia?.(reducedMotionPreference);
    const connection = "connection" in navigator ? navigator.connection : null;
    const saveData =
      connection &&
      typeof connection === "object" &&
      "saveData" in connection &&
      connection.saveData;
    function update() {
      setMotionAllowed(!saveData && !motion?.matches);
    }
    update();
    motion?.addEventListener?.("change", update);
    return () => {
      motion?.removeEventListener?.("change", update);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.defaultMuted = true;
    video.muted = true;
    video.playbackRate = 0.8;
    let visible = true;
    const syncPlayback = () => {
      if (!visible || document.hidden) {
        video.pause();
      } else {
        video.play()?.catch(() => {
          // Keep the static artwork visible if autoplay is blocked.
        });
      }
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            syncPlayback();
          });
    observer?.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();
    return () => {
      visible = false;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, [motionAllowed, playbackFailed]);

  return (
    <div className="smoke-film" aria-hidden="true">
      {motionAllowed && !playbackFailed && (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setPlaybackFailed(true)}
          onLoadedData={() => setVideoReady(true)}
          className={videoReady ? "is-ready" : undefined}
        >
          <source src="/assets/motion/ink-pour.mp4?v=2" type="video/mp4" />
        </video>
      )}
    </div>
  );
};

export default InkAnimation;
