type View = Readonly<{
  id: keyof typeof boundariesByView;
  label: string;
  icon: string;
  listLabel?: string;
  places: readonly { name: string; kind: string; inPerson?: boolean; text: string }[];
}>;
type Drawing = Readonly<{
  boundaries: Record<string, string>;
  pins: Record<string, number[]>;
  labels?: Record<string, number[]>;
}>;
import { useState } from "react";
import boundariesByView from "./areaBoundaries.json";
import {
  greaterManchesterBoroughs,
  northernRegions,
  serviceNavigation,
} from "../../shared/siteContent.ts";
import { AppLink } from "../../routing/Router.tsx";
import { Icon } from "../../shared/Icon.tsx";
import { toneAt } from "../../shared/SiteComponents.tsx";

const onlineCopy = "Online, with the same prices and a written scope.";
const views: readonly View[] = [
  {
    id: "gm",
    label: "Greater Manchester",
    icon: "location",
    listLabel: "Greater Manchester boroughs we serve",
    places: greaterManchesterBoroughs.map((name) => ({
      name,
      kind: "Greater Manchester",
      inPerson: true,
      text:
        name === "Manchester"
          ? "Our home base. We can meet in person by arrangement, or online if you prefer."
          : `We work with organisations in ${name}, online or in person by arrangement.`,
    })),
  },
  {
    id: "north",
    label: "The North",
    icon: "compass",
    listLabel: "Regions we serve",
    places: northernRegions.map(([name, locations]) => {
      const inPerson = name === "North East England";
      return {
        name,
        kind: "North of England",
        inPerson,
        text: `${locations}. ${inPerson ? "Online, with in-person workshops by arrangement." : onlineCopy}`,
      };
    }),
  },
  {
    id: "uk",
    label: "UK online",
    icon: "web",
    places: [{ name: "The rest of the UK", kind: "UK-wide", text: onlineCopy }],
  },
];

const mapWidth = 640;
const mapHeight = 400;
const labelsBelow = ["Manchester", "Trafford", "Yorkshire and the Humber"];

// Simplified ONS district and region boundaries and Natural Earth country outlines
// are projected to a shared canvas size. The positions use the same projection.
const MapDrawing = ({ selected, boundaries, pins, labels }: Drawing & { selected: string }) => {
  const [hubX, hubY] = pins.Manchester;
  return (
    <svg
      className="areamap-drawing"
      viewBox={`0 0 ${mapWidth} ${mapHeight}`}
      aria-hidden={!labels || undefined}
      role={labels ? "img" : undefined}
      aria-label={
        labels
          ? "UK online coverage across England, Scotland, Wales and Northern Ireland"
          : undefined
      }
    >
      {!labels && (
        <metadata>
          Source: Office for National Statistics licensed under the Open Government Licence v3.0
          (https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/). Contains OS
          data © Crown copyright and database right 2024.
        </metadata>
      )}
      {Object.entries(boundaries).map(([name, shape]) => (
        <path
          key={name}
          className="areamap-boundary"
          data-highlight={name === selected || (labels && name !== "Ireland")}
          d={shape}
        />
      ))}
      <g className="areamap-connections">
        {Object.entries(pins).map(([name, [x, y]]) =>
          name === "Manchester" ? null : (
            <path key={name} d={`M${hubX} ${hubY} Q${hubX} ${y} ${x} ${y}`} />
          ),
        )}
      </g>
      {Object.entries(pins).map(([name, [x, y]]) => (
        <circle
          key={name}
          className="areamap-point"
          data-highlight={name === selected || name === "Manchester"}
          cx={x}
          cy={y}
          r={4}
        />
      ))}
      {labels && (
        <g className="areamap-country-labels">
          {Object.entries(labels).map(([name, [x, y, labelX, labelY]]) => {
            const right = labelX > x;
            return (
              <g key={name}>
                <path d={`M${x} ${y} L${labelX + (right ? -6 : 6)} ${labelY}`} />
                <text x={labelX} y={labelY + 4} textAnchor={right ? "start" : "end"}>
                  {name}
                </text>
              </g>
            );
          })}
          <text className="areamap-hub-label" x={hubX + 12} y={hubY + 4}>
            Manchester
          </text>
        </g>
      )}
      <g className="areamap-compass" transform={`translate(${mapWidth - 32} 32)`}>
        <text y="-6" textAnchor="middle">
          N
        </text>
        <path d="M0 0 4 10 0 8 -4 10Z" />
      </g>
    </svg>
  );
};

export const AreaMap = () => {
  const [selection, setSelection] = useState({ view: 0, place: 0 });
  const { id, places, listLabel } = views[selection.view];
  const place = places[selection.place];
  const { boundaries, pins, labels }: Drawing = boundariesByView[id];

  return (
    <div className="areamap">
      <div
        className="areamap-toolbar option-toolbar"
        role="group"
        aria-label="Choose an area to explore"
      >
        {views.map(({ id: viewId, label, icon }, index) => (
          <button
            key={viewId}
            type="button"
            className="tone"
            data-tone={toneAt(index)}
            aria-controls="area-coverage"
            aria-pressed={selection.view === index}
            onClick={() => setSelection({ view: index, place: 0 })}
          >
            <Icon name={icon} />
            {label}
          </button>
        ))}
      </div>

      <div className="areamap-layout tone" id="area-coverage" data-tone={toneAt(selection.view)}>
        <div className="areamap-frame">
          <div className="areamap-stage">
            <MapDrawing selected={place.name} boundaries={boundaries} pins={pins} labels={labels} />
            {listLabel && (
              <ul className="areamap-places" aria-label={listLabel}>
                {places.map(({ name }, index) => {
                  const [x, y] = pins[name];
                  return (
                    <li
                      key={name}
                      style={{
                        "--map-x": `${(x / mapWidth) * 100}%`,
                        "--map-y": `${(y / mapHeight) * 100}%`,
                      }}
                    >
                      <button
                        type="button"
                        data-label-below={labelsBelow.includes(name) || undefined}
                        aria-pressed={selection.place === index}
                        onClick={() => setSelection({ view: selection.view, place: index })}
                      >
                        <span>{name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="areamap-panel">
          <div aria-live="polite">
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
                <dd>{place.inPerson ? "By arrangement" : "Online only"}</dd>
              </div>
            </dl>
          </div>
          <h4>Help available here</h4>
          <ul className="areamap-services" id="local-services">
            {serviceNavigation.map(([to, label, icon]) => (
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
