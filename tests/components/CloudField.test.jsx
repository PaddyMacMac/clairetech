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
  it("pauses and resumes the ink animation at the current frame", () => {
    const { play, pause } = setup();
    render(<CloudField />);
    const video = document.querySelector("video");
    expect(play).toHaveBeenCalled();
    expect(video).toHaveAttribute("preload", "auto");
    expect(video).not.toHaveAttribute("poster");
    expect(video.style.opacity).toBe("0");
    fireEvent.loadedData(video);
    expect(video.style.opacity).toBe("1");
    video.currentTime = 8;
    fireEvent.click(screen.getByRole("button", { name: "Pause background animation" }));
    expect(pause).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play background animation" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    fireEvent.click(screen.getByRole("button", { name: "Play background animation" }));
    expect(video.currentTime).toBe(8);
    expect(play).toHaveBeenCalledTimes(2);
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
  it("offers a play control when browser autoplay is blocked", async () => {
    const { play } = setup();
    play.mockRejectedValue(new Error("Autoplay blocked"));
    await act(async () => {
      render(<CloudField />);
    });
    expect(screen.getByRole("button", { name: "Play background animation" })).toBeInTheDocument();
  });
});
