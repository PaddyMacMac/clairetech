import { act, fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import InkAnimation from "../../src/features/home/InkAnimation.tsx";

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

describe("InkAnimation", () => {
  it("plays the ink animation without displaying a motion button", () => {
    const { play } = setup();
    render(<InkAnimation />);
    const video = document.querySelector("video");
    expect(play).toHaveBeenCalled();
    expect(video).toHaveAttribute("preload", "auto");
    expect(video).toHaveAttribute("autoplay");
    expect(video).not.toHaveAttribute("poster");
    expect(video.style.opacity).toBe("0");
    fireEvent.loadedData(video);
    expect(video.style.opacity).toBe("1");
    expect(screen.queryByRole("button")).toBeNull();
  });
  it("uses a plain background without loading the video for reduced motion", () => {
    const { play } = setup(true);
    const { container } = render(<InkAnimation />);
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".smoke-film").style.background).toBe("");
    expect(screen.queryByRole("button")).toBeNull();
    expect(play).not.toHaveBeenCalled();
  });
  it("removes the video immediately when reduced motion is requested", () => {
    const { preference, pause } = setup();
    const { container } = render(<InkAnimation />);
    const listener = preference.addEventListener.mock.calls[0][1];
    act(() => {
      preference.matches = true;
      listener();
    });
    expect(container.querySelector("video")).toBeNull();
    expect(container.querySelector(".smoke-film").style.background).toBe("");
    expect(pause).toHaveBeenCalled();
  });
  it("keeps the video available when the initial autoplay attempt is blocked", async () => {
    const { play } = setup();
    play.mockRejectedValue(new Error("Autoplay blocked"));
    await act(async () => {
      render(<InkAnimation />);
    });
    expect(document.querySelector("video")).toBeInTheDocument();
    expect(document.querySelector(".smoke-film").style.background).toBe("");
    expect(screen.queryByRole("button")).toBeNull();
  });
});

it("plays on a phone when data saving and reduced motion are off", () => {
  const { play } = setup();
  render(<InkAnimation />);
  expect(play).toHaveBeenCalled();
  expect(document.querySelector("video")).toHaveAttribute("playsinline");
});
it("avoids downloading the video when data saving is enabled", () => {
  const { play } = setup();
  vi.spyOn(window, "navigator", "get").mockReturnValue({ connection: { saveData: true } });
  render(<InkAnimation />);
  expect(document.querySelector("video")).toBeNull();
  expect(play).not.toHaveBeenCalled();
});

it("keeps the hero content in place when the video cannot decode", () => {
  setup();
  const { container } = render(<InkAnimation />);
  fireEvent.error(container.querySelector("video"));
  expect(container.querySelector("video")).toBeNull();
  expect(container.querySelector(".smoke-film")).toBeInTheDocument();
});
