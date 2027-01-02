import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HeroAtmosphere from "../../src/features/home/HeroAtmosphere.tsx";

const setup = (reduce = false) => {
  const preference = { matches: reduce, addEventListener: vi.fn(), removeEventListener: vi.fn() };
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => preference),
  );
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  return { preference, play };
};

describe("HeroAtmosphere", () => {
  it("plays the muted hero animation without a visible control", () => {
    const { play } = setup();
    const { container } = render(<HeroAtmosphere />);
    const atmosphere = container.querySelector(".hero-atmosphere");
    const video = atmosphere.querySelector("video");

    expect(atmosphere).toHaveAttribute("aria-hidden", "true");
    expect(atmosphere).toHaveClass("is-animated");
    expect(video).toHaveAttribute("preload", "auto");
    expect(video).toHaveAttribute("playsinline");
    expect(video).not.toHaveAttribute("loop");
    expect(video.querySelector("source")).toHaveAttribute("src", "/assets/motion/ink-pour.mp4?v=3");
    expect(play).toHaveBeenCalled();
    fireEvent.loadedData(video);
    expect(video).toHaveClass("is-ready");
    expect(container.querySelector("button")).toBeNull();
  });

  it("fades out after its single playback and does not replay", () => {
    const { play } = setup();
    const { container } = render(<HeroAtmosphere />);
    const video = container.querySelector("video");

    fireEvent.ended(video);
    expect(video).toHaveClass("is-finished");
    document.dispatchEvent(new Event("visibilitychange"));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it("does not load the video when reduced motion is requested", () => {
    setup(true);
    const { container } = render(<HeroAtmosphere />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".hero-atmosphere")).not.toHaveClass("is-animated");
  });

  it("does not load the video when data saving is enabled", () => {
    setup();
    vi.spyOn(window, "navigator", "get").mockReturnValue({
      connection: { saveData: true },
    });
    const { container } = render(<HeroAtmosphere />);
    expect(container.querySelector("video")).toBeNull();
  });
});
