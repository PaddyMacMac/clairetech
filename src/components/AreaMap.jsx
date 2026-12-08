import { useState } from "react";
import { greaterManchesterBoroughs, navigation, northernRegions } from "../data/siteContent.jsx";
import { AppLink } from "../routing/Router.jsx";
import { Icon } from "./Icon.jsx";

// Where each place sits on the square map, as a percentage across and down.
// Manchester is the hub at the centre; the boroughs ring it roughly as they
// sit on the ground, then the regions and the rest of the UK.
const boroughSpots = {
  Manchester: [50, 50],
  Salford: [43, 45],
  Trafford: [42, 57],
  Stockport: [52, 64],
  Tameside: [62, 56],
  Oldham: [61, 44],
  Rochdale: [62, 35],
  Bury: [52, 33],
  Bolton: [43, 34],
  Wigan: [35, 41],
};

const regionSpots = [
  [21, 32],
  [79, 38],
  [64, 14],
];

const ukSpot = [50, 89];
const HUB = [50, 50];

const ONLINE = "Online, with the same prices and a written scope.";

const boroughs = greaterManchesterBoroughs.map((name) => ({
  id: name,
  name,
  group: "gm",
  spot: boroughSpots[name],
  kind: "Greater Manchester",
  text:
    name === "Manchester"
      ? "Our home base. We meet in person by arrangement, or online if you prefer."
      : `We work with organisations in ${name}, in person by arrangement or online if you prefer.`,
}));

const regions = northernRegions.map(([name, places], index) => ({
  id: name,
  name,
  group: "north",
  spot: regionSpots[index],
  kind: "The North of England",
  text: `${places}. ${
    name === "North East England"
      ? "Online, with in-person workshops by arrangement."
      : "Online, with the same prices and a written scope."
  }`,
}));

const restOfUk = {
  id: "uk",
  name: "The rest of the UK",
  group: "uk",
  spot: ukSpot,
  kind: "Online",
  text: ONLINE,
};

const allPlaces = [...boroughs, ...regions, restOfUk];

// How we meet people in each place, taken from the "how we work" copy.
const inPerson = (place) =>
  place.group === "gm" || place.id === "North East England" ? "By arrangement" : "Online only";

// The three views of the map: how far it zooms and which place it starts on.
const views = [
  { id: "gm", label: "Greater Manchester", start: "Manchester", icon: "location" },
  { id: "north", label: "The North", start: regions[0].id, icon: "compass" },
  { id: "uk", label: "UK online", start: "uk", icon: "web" },
];

const services = navigation.slice(0, 3);

const lineTo = ([x, y]) => `M${HUB[0]} ${HUB[1]} L${x} ${y}`;
// Regions curve away from the hub, like routes across the network.
const curveTo = ([x, y]) => {
  const midX = (HUB[0] + x) / 2;
  const midY = (HUB[1] + y) / 2;
  return `M${HUB[0]} ${HUB[1]} Q${midX + (y - HUB[1]) * 0.18} ${midY - (x - HUB[0]) * 0.18} ${x} ${y}`;
};

const Node = ({ place, selected, onSelect }) => (
  <li
    className="areamap-node"
    data-group={place.group}
    data-hub={place.id === "Manchester" ? "" : undefined}
    style={{ "--x": place.spot[0], "--y": place.spot[1] }}
  >
    <button
      type="button"
      className="areamap-button"
      aria-pressed={selected === place.id}
      data-side={place.group === "gm" ? (place.spot[0] < 50 ? "left" : "right") : "top"}
      onClick={() => onSelect(place.id)}
    >
      <span className="areamap-dot" aria-hidden="true" />
      <span className="areamap-label">{place.name}</span>
    </button>
  </li>
);

// A glowing network map of where ClaireTech works. Pick a view or a place and
// the map zooms in, while the panel beside it says what that area means.
export const AreaMap = () => {
  const [selected, setSelected] = useState("Manchester");
  const place = allPlaces.find(({ id }) => id === selected);
  const view = place.group;
  const nearby = allPlaces.filter((other) => other.group === view && other.id !== selected);

  return (
    <div className="areamap" data-view={view}>
      <div className="areamap-toolbar" role="group" aria-label="Choose an area to explore">
        {views.map(({ id, label, start, icon }) => (
          <button
            type="button"
            key={id}
            className="areamap-tab"
            aria-pressed={view === id}
            onClick={() => setSelected(start)}
          >
            <Icon name={icon} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="areamap-layout">
        <div className="areamap-frame">
          <p className="areamap-hud">
            <span className="areamap-hud-dot" aria-hidden="true" />
            Coverage map
          </p>
          <div className="areamap-stage">
            <div className="areamap-radar" aria-hidden="true" />
            <span className="areamap-ring areamap-ring-gm" aria-hidden="true" />
            <span className="areamap-ring areamap-ring-north" aria-hidden="true" />
            <span className="areamap-ring areamap-ring-uk" aria-hidden="true" />
            <svg className="areamap-lines" viewBox="0 0 100 100" aria-hidden="true">
              <g className="areamap-lines-gm">
                {boroughs.slice(1).map(({ id, spot }) => (
                  <path key={id} d={lineTo(spot)} />
                ))}
              </g>
              <g className="areamap-lines-north">
                {regions.map(({ id, spot }) => (
                  <path key={id} d={curveTo(spot)} />
                ))}
                <path d={curveTo(ukSpot)} />
              </g>
            </svg>
            <ul className="areamap-nodes" aria-label="Greater Manchester boroughs we serve">
              {boroughs.map((borough) => (
                <Node key={borough.id} place={borough} selected={selected} onSelect={setSelected} />
              ))}
            </ul>
            <ul className="areamap-nodes" aria-label="Regions we serve">
              {[...regions, restOfUk].map((region) => (
                <Node key={region.id} place={region} selected={selected} onSelect={setSelected} />
              ))}
            </ul>
          </div>
        </div>

        <div className="areamap-panel" aria-live="polite">
          <p className="areamap-kind">{place.kind}</p>
          <h3>{place.name}</h3>
          <p className="areamap-text">{place.text}</p>
          <dl className="areamap-meet">
            <div>
              <dt>
                <Icon name="videoCall" />
                Online
              </dt>
              <dd>Available</dd>
            </div>
            <div>
              <dt>
                <Icon name="people" />
                In person
              </dt>
              <dd>{inPerson(place)}</dd>
            </div>
          </dl>
          {nearby.length > 0 && (
            <>
              <p className="areamap-services-label">
                {view === "gm" ? "Other boroughs" : "Other regions"}
              </p>
              <ul className="areamap-nearby" aria-label="Other places in this area">
                {nearby.map(({ id, name }) => (
                  <li key={id}>
                    <button type="button" onClick={() => setSelected(id)}>
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
          <p className="areamap-services-label areamap-services-heading">Help available here</p>
          <ul className="areamap-services" id="local-services">
            {services.map(([to, label, icon]) => (
              <li key={to}>
                <AppLink to={to}>
                  <Icon name={icon} />
                  {label}
                </AppLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
