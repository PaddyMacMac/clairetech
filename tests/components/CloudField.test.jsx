import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CloudField from "../../src/components/CloudField.jsx";

const setup = (reduce = false) => {
  const preference = { matches: reduce, addEventListener: vi.fn(), removeEventListener: vi.fn() };
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => preference),
  );
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  return { preference, play, pause };
};

describe("CloudField", () => {
  it("plays the ink animation without displaying a motion button", () => {
    const { play } = setup();
    render(<CloudField />);
    const video = document.querySelector("video");
    expect(play).toHaveBeenCalled();
    expect(video).toHaveAttribute("preload", "auto");
    expect(video).not.toHaveAttribute("poster");
    expect(video.style.opacity).toBe("0");
    fireEvent.loadedData(video);
    expect(video.style.opacity).toBe("1");
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("uses a still background without loading the video for reduced motion", () => {
    const { play } = setup(true);
    const { container } = render(<CloudField />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".smoke-film").style.background).toContain(
      "/assets/motion/lava-colour-poster.jpg",
    );
    expect(screen.queryByRole("button")).toBeNull();
    expect(play).not.toHaveBeenCalled();
  });
  it("uses the still background on phones when motion is desktop-only", () => {
    const { play } = setup();
    const { container } = render(<CloudField desktopOnly />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".smoke-film").style.background).toContain(
      "/assets/motion/lava-colour-poster.jpg",
    );
    expect(play).not.toHaveBeenCalled();
  });
  it("uses the still background when browser autoplay is blocked", async () => {
    const { play } = setup();
    play.mockRejectedValue(new Error("Autoplay blocked"));
    await act(async () => {
      render(<CloudField />);
    });
    expect(document.querySelector("video")).toBeNull();
    expect(document.querySelector(".smoke-film").style.background).toContain(
      "/assets/motion/lava-colour-poster.jpg",
    );
    expect(screen.queryByRole("button")).toBeNull();
  });
});
