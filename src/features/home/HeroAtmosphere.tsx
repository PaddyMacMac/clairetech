import { useEffect, useRef, useState } from "react";

const reducedMotionPreference = "(prefers-reduced-motion: reduce)";

const HeroAtmosphere = () => {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playbackFailed, setPlaybackFailed] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [animationFinished, setAnimationFinished] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFinishedRef = useRef(false);

  useEffect(() => {
    const motion = window.matchMedia?.(reducedMotionPreference);
    const connection = "connection" in navigator ? navigator.connection : null;
    const saveData =
      connection &&
      typeof connection === "object" &&
      "saveData" in connection &&
      connection.saveData;
    const update = () => setMotionAllowed(!saveData && !motion?.matches);

    update();
    motion?.addEventListener?.("change", update);
    return () => motion?.removeEventListener?.("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playbackRate = 0.8;
    let visible = true;
    const syncPlayback = () => {
      if (!visible || document.hidden || animationFinishedRef.current) {
        video.pause();
      } else {
        void video.play().catch(() => setPlaybackFailed(true));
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
    <div className={`hero-atmosphere${motionAllowed ? " is-animated" : ""}`} aria-hidden="true">
      {motionAllowed && !playbackFailed && (
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          onError={() => setPlaybackFailed(true)}
          onLoadedData={() => setVideoReady(true)}
          onEnded={() => {
            animationFinishedRef.current = true;
            setAnimationFinished(true);
          }}
          className={
            `${videoReady ? "is-ready" : ""}${animationFinished ? " is-finished" : ""}`.trim() ||
            undefined
          }
        >
          <source src="/assets/motion/ink-pour.mp4?v=3" type="video/mp4" />
        </video>
      )}
    </div>
  );
};

export default HeroAtmosphere;
