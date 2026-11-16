import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "./SiteComponents.jsx";

const stations = {
  plan: { label: "Plan", icon: "plan", point: [14, 28] },
  prototype: { label: "Prototype", icon: "code", point: [48, 15] },
  test: { label: "Test", icon: "validate", point: [84, 26] },
  data: { label: "Data", icon: "data", point: [14, 67] },
  models: { label: "AI models", icon: "ai", point: [48, 53] },
  integrate: { label: "Integrate", icon: "flow", point: [84, 63] },
  launch: { label: "Launch", icon: "launch", point: [48, 82] },
};

const connections = [
  { from: "plan", to: "prototype", bends: [[28, 28], [28, 15]], colour: "teal" },
  { from: "prototype", to: "test", bends: [[69, 15], [69, 26]], colour: "teal" },
  { from: "plan", to: "data", colour: "blue" },
  { from: "prototype", to: "models", colour: "teal" },
  { from: "test", to: "integrate", colour: "blue" },
  { from: "data", to: "models", bends: [[32, 67], [32, 53]], colour: "teal" },
  { from: "models", to: "integrate", bends: [[65, 53], [65, 63]], colour: "teal" },
  { from: "data", to: "launch", bends: [[14, 82]], colour: "blue" },
  { from: "models", to: "launch", colour: "teal" },
  { from: "integrate", to: "launch", bends: [[84, 82]], colour: "blue" },
].map(({ from, to, bends = [], colour }) => ({
  from,
  to,
  colour,
  id: `${from}-${to}`,
  points: [stations[from].point, ...bends, stations[to].point],
}));

const technologies = [
  "AI", "Java", "Spring Boot", "Spring AI", "JavaScript", "TypeScript", "Node.js",
  "React", "SQL", "NoSQL", "Azure", "AWS",
];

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
        legs: [...legs, {
          id: connection.id,
          points: forwards ? connection.points : [...connection.points].reverse(),
        }],
      });
    }
  }

  return [];
};

const traceStyle = ([fromX, fromY], [toX, toY]) => ({
  left: `${Math.min(fromX, toX)}%`,
  top: `${Math.min(fromY, toY)}%`,
  width: fromX === toX ? 2 : `${Math.abs(toX - fromX)}%`,
  height: fromY === toY ? 2 : `${Math.abs(toY - fromY)}%`,
});

const routeFrames = (route) => {
  const points = route.flatMap(({ points }, index) => index === 0 ? points : points.slice(1));
  let distance = 0;
  const frames = points.map(([x, y], index) => {
    if (index > 0) {
      const [lastX, lastY] = points[index - 1];
      distance += Math.abs(x - lastX) + Math.abs(y - lastY);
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
  ["plan", "prototype", "test", "integrate", "launch", "data", "plan"],
  ["prototype", "models", "integrate", "launch", "models", "data", "plan", "prototype"],
].map((stops) => routeFrames(
  stops.slice(1).flatMap((station, index) => findRoute(stops[index], station)),
));

export default function AiCircuitBoard() {
  const [{ from, to }, setEndpoints] = useState({ from: "plan", to: "integrate" });
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const route = useMemo(() => {
    if (!to || from < to) return findRoute(from, to);

    return findRoute(to, from).reverse().map(({ id, points }) => ({
      id,
      points: [...points].reverse(),
    }));
  }, [from, to]);
  const activeConnections = new Set(route.map(({ id }) => id));
  const boardRef = useRef(null);
  const animations = useRef([]);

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
    animations.current = bots.filter((bot) => typeof bot.animate === "function").map((bot, index) => {
      const patrol = bot.dataset.patrol;
      if (patrol !== undefined) {
        const patrolDuration = patrol === "0" ? 12000 : 14500;
        return bot.animate(patrolFrames[patrol], {
          duration: patrolDuration,
          delay: patrol === "0" ? -2200 : -7600,
          iterations: Infinity,
        });
      }
      return bot.animate(frames, { duration, delay: index * -duration / 2, iterations: Infinity });
    });

    return () => {
      animations.current.forEach((animation) => animation.cancel());
      animations.current = [];
    };
  }, [route, reducedMotion]);

  useEffect(() => {
    animations.current.forEach((animation) => (paused ? animation.pause() : animation.play()));
  }, [paused, route, reducedMotion]);

  const selectStation = (station) => {
    setEndpoints((current) => current.to || current.from === station
      ? { from: station, to: null }
      : { from: current.from, to: station });
  };

  return (
    <section className="ai-circuit" aria-labelledby="ai-circuit-title" data-paused={paused}>
      <div className="ai-circuit-header">
        <h3 id="ai-circuit-title">Be part of the AI revolution...</h3>
        <button className="ai-circuit-motion" type="button" onClick={() => setPaused((previous) => !previous)}>
          {paused ? "Resume motion" : "Pause motion"}
        </button>
      </div>
      <div className="ai-circuit-ticker">
        <div className="ai-circuit-ticker-track">
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-label={duplicate ? undefined : "Technologies"} aria-hidden={duplicate || undefined}>
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          ))}
        </div>
      </div>
      <div className="ai-map" role="group" aria-label="AI project map" ref={boardRef}>
        {connections.map(({ id, points, colour }) => (
          <div className="ai-map-track" data-colour={colour} data-active={activeConnections.has(id)} key={id} aria-hidden="true">
            {points.slice(1).map((point, index) => (
              <span className="ai-map-segment" key={point.join(",")} style={traceStyle(points[index], point)} />
            ))}
          </div>
        ))}
        {patrolFrames.map((_, index) => (
          <span className="ai-map-bot" data-patrol={index} aria-hidden="true" key={`patrol-${index}`}><Icon name="ai" /></span>
        ))}
        {to && [0, 1].map((bot) => (
          <span className="ai-map-bot" aria-hidden="true" key={bot}><Icon name="ai" /></span>
        ))}
        {Object.entries(stations).map(([id, { label, icon, point: [x, y] }]) => (
          <button
            className="ai-map-station"
            type="button"
            aria-pressed={id === from || id === to}
            onClick={() => selectStation(id)}
            style={{ left: `${x}%`, top: `${y}%` }}
            key={id}
          >
            <span className="ai-map-station-icon"><Icon name={icon} /></span>
            <span className="ai-map-station-label">{label}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        {to ? `${stations[from].label} to ${stations[to].label}.` : `Starting at ${stations[from].label}. Select another station as your destination.`}
      </p>
    </section>
  );
}
