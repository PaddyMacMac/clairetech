import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./SiteComponents.jsx";

const stations = {
  plan: { label: "Plan", icon: "plan", point: [16, 30] },
  data: { label: "Data", icon: "data", point: [16, 64] },
  prototype: { label: "Prototype", icon: "code", point: [50, 17] },
  models: { label: "AI models", icon: "ai", point: [50, 47] },
  test: { label: "Test", icon: "validate", point: [50, 77] },
  integrate: { label: "Integrate", icon: "flow", point: [84, 30] },
  launch: { label: "Launch", icon: "launch", point: [84, 64] },
};

const connections = [
  ["plan", "prototype"],
  ["plan", "models"],
  ["data", "models"],
  ["data", "test"],
  ["prototype", "integrate"],
  ["models", "integrate"],
  ["models", "launch"],
  ["test", "launch"],
].map(([from, to]) => ({
  from,
  to,
  id: `${from}-${to}`,
  points: [stations[from].point, stations[to].point],
}));

const technologies = [
  "AI",
  "Java",
  "Spring Boot",
  "Spring AI",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "React",
  "SQL",
  "NoSQL",
  "Azure",
  "AWS",
];

const waveSamples = Array.from({ length: 41 }, (_, index) => {
  const progress = index / 40;
  const amplitude = Math.sin(progress * Math.PI) * 36;
  return [progress * 100, 50 - Math.sin(progress * 4 * Math.PI) * amplitude];
});
export const circuitWaveMask = `polygon(${[
  ...waveSamples.map(([x, y]) => `${x}% ${(y - 5).toFixed(2)}%`),
  ...[...waveSamples].reverse().map(([x, y]) => `${x}% ${(y + 5).toFixed(2)}%`),
].join(", ")})`;

function BinaryReadout({ reducedMotion }) {
  const [value, setValue] = useState(0x5a5c);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      const increment = 1 + Math.floor(Math.random() * 4095);
      setValue((previous) => (previous + increment) & 0xffff);
    }, 110);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  const digits = value.toString(2).padStart(16, "0");
  return (
    <div className="ai-map-binary" aria-hidden="true">
      <span className="ai-map-register-title">GPU register</span>
      <div className="ai-map-register-bits">
        {[0, 4, 8, 12].map((offset) => (
          <span className="ai-map-register-group" key={offset}>
            {Array.from(digits.slice(offset, offset + 4), (bit, index) => (
              <span data-bit={bit} key={index}>
                {bit}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

const findRoute = (from, to) => {
  if (!to) return [];

  const queue = [{ station: from, legs: [] }];
  const visited = new Set([from]);

  for (const { station, legs } of queue) {
    if (station === to) return legs;

    for (const connection of connections) {
      const forwards = connection.from === station;
      const next = forwards ? connection.to : connection.from;
      if ((!forwards && connection.to !== station) || visited.has(next)) continue;

      visited.add(next);
      queue.push({
        station: next,
        legs: [
          ...legs,
          {
            id: connection.id,
            points: forwards ? connection.points : [...connection.points].reverse(),
          },
        ],
      });
    }
  }

  return [];
};

const routeFrames = (route) => {
  const points = route.flatMap(({ points }, index) => (index === 0 ? points : points.slice(1)));
  let distance = 0;
  const frames = points.map(([x, y], index) => {
    if (index > 0) {
      const [lastX, lastY] = points[index - 1];
      distance += Math.hypot(x - lastX, y - lastY);
    }
    return { left: `${x}%`, top: `${y}%`, distance };
  });
  return frames.map(({ left, top, distance: travelled }) => ({
    left,
    top,
    opacity: 1,
    offset: travelled / distance,
  }));
};

const patrolFrames = [
  ["plan", "prototype", "integrate", "models", "plan"],
  ["data", "test", "launch", "models", "data"],
].map((stops) =>
  routeFrames(stops.slice(1).flatMap((station, index) => findRoute(stops[index], station))),
);

export default function AiCircuitBoard() {
  const titleId = useId();
  const [{ from, to }, setEndpoints] = useState({ from: "plan", to: "integrate" });
  const [reducedMotion, setReducedMotion] = useState(false);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const route = useMemo(() => {
    if (!to || from < to) return findRoute(from, to);

    return findRoute(to, from)
      .reverse()
      .map(({ id, points }) => ({
        id,
        points: [...points].reverse(),
      }));
  }, [from, to]);
  const activeConnections = new Map(route.map(({ id, points }) => [id, points]));
  const boardRef = useRef(null);
  const animations = useRef([]);

  useLayoutEffect(() => {
    const board = boardRef.current;
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = board;
      setBoardSize((previous) =>
        previous.width === width && previous.height === height ? previous : { width, height },
      );
    };
    measure();
    if (typeof ResizeObserver !== "function") return;

    const observer = new ResizeObserver(measure);
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!preference) return;

    const updateMotion = () => setReducedMotion(preference.matches);
    updateMotion();
    preference.addEventListener("change", updateMotion);
    return () => preference.removeEventListener("change", updateMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const bots = [...boardRef.current.querySelectorAll(".ai-map-bot")];
    const frames = routeFrames(route);
    const duration = Math.max(4000, frames.length * 680);
    animations.current = bots
      .filter((bot) => typeof bot.animate === "function")
      .map((bot, index) => {
        const patrol = bot.dataset.patrol;
        if (patrol !== undefined) {
          const patrolDuration = patrol === "0" ? 12000 : 14500;
          return bot.animate(patrolFrames[patrol], {
            duration: patrolDuration,
            delay: patrol === "0" ? -2200 : -7600,
            iterations: Infinity,
          });
        }
        return bot.animate(frames, {
          duration,
          delay: (index * -duration) / 2,
          iterations: Infinity,
        });
      });

    return () => {
      animations.current.forEach((animation) => animation.cancel());
      animations.current = [];
    };
  }, [route, reducedMotion]);

  const selectStation = (station) => {
    setEndpoints((current) =>
      current.to || current.from === station
        ? { from: station, to: null }
        : { from: current.from, to: station },
    );
  };

  return (
    <section className="ai-circuit" aria-labelledby={titleId}>
      <div className="ai-circuit-header">
        <div className="ai-circuit-heading">
          <h3 id={titleId}>
            Join ClaireTech.uk{" "}
            <span className="ai-circuit-subtitle">be part of the AI revolution</span>
            <span className="ai-circuit-text-flash" aria-hidden="true">
              Join ClaireTech.uk be part of the AI revolution
            </span>
          </h3>
        </div>
      </div>
      <div className="ai-circuit-ticker">
        <div className="ai-circuit-ticker-track">
          {[false, true].map((duplicate) => (
            <ul
              key={String(duplicate)}
              aria-label={duplicate ? undefined : "Technologies"}
              aria-hidden={duplicate || undefined}
            >
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div
        className="ai-map"
        role="group"
        aria-label="AI project map"
        style={{ "--wave-mask": circuitWaveMask }}
        ref={boardRef}
      >
        <span
          className="ai-map-charge"
          style={{
            "--charge-x": `${stations.models.point[0]}%`,
            "--charge-y": `${stations.models.point[1]}%`,
          }}
          aria-hidden="true"
        />
        <BinaryReadout reducedMotion={reducedMotion} />
        {connections.map(({ id, points }, traceIndex) => {
          const activePoints = activeConnections.get(id);
          const [start, end] = activePoints || points;
          const [x, y] = start;
          const [nextX, nextY] = end;
          const dx = ((nextX - x) * boardSize.width) / 100;
          const dy = ((nextY - y) * boardSize.height) / 100;
          const angle = Math.atan2(dy, dx);
          return (
            <div
              className="ai-map-track"
              data-active={Boolean(activePoints)}
              key={id}
              aria-hidden="true"
            >
              <span
                className="ai-map-segment"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: Math.hypot(dx, dy),
                  "--vector-turn": `${angle}rad`,
                }}
              >
                <span
                  className="ai-map-vector-pulse"
                  style={{ animationDelay: `${traceIndex * -0.63}s` }}
                />
              </span>
              <span
                className="ai-map-spark"
                style={{
                  left: `${(x + nextX) / 2}%`,
                  top: `${(y + nextY) / 2}%`,
                  animationDelay: `${traceIndex * -0.67}s`,
                }}
              />
            </div>
          );
        })}
        {patrolFrames.map((_, index) => (
          <span
            className="ai-map-bot"
            data-patrol={index}
            aria-hidden="true"
            key={`patrol-${index}`}
          >
            <Icon name="ai" />
          </span>
        ))}
        {to &&
          [0, 1].map((bot) => (
            <span className="ai-map-bot" aria-hidden="true" key={bot}>
              <Icon name="ai" />
            </span>
          ))}
        {Object.entries(stations).map(
          ([
            id,
            {
              label,
              icon,
              point: [x, y],
            },
          ]) => (
            <button
              className="ai-map-station"
              type="button"
              data-core={id === "models" || undefined}
              data-endpoint={id === from ? "start" : id === to ? "end" : undefined}
              aria-pressed={id === from || id === to}
              onClick={() => selectStation(id)}
              style={{ left: `${x}%`, top: `${y}%` }}
              key={id}
            >
              <span className="ai-map-station-icon">
                <Icon name={icon} />
              </span>
              <span className="ai-map-station-label">{label}</span>
            </button>
          ),
        )}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {to
          ? `${stations[from].label} to ${stations[to].label}.`
          : `Starting at ${stations[from].label}. Select another station as your destination.`}
      </p>
    </section>
  );
}
