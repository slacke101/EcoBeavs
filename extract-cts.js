import fs from "fs";
import { parse } from "csv-parse/sync";

function readCsv(path) {
  return parse(fs.readFileSync(path, "utf8"), { columns: true });
}

const routes = readCsv("gtfs/routes.txt");
const trips = readCsv("gtfs/trips.txt");
const shapes = readCsv("gtfs/shapes.txt");
const stopTimes = readCsv("gtfs/stop_times.txt");
const stops = readCsv("gtfs/stops.txt");

// index for quick lookup
const stopById = Object.fromEntries(stops.map((s) => [s.stop_id, s]));

// group shapes
const byShape = {};
for (const row of shapes) {
  const id = row.shape_id;
  if (!byShape[id]) byShape[id] = [];
  byShape[id].push({
    seq: Number(row.shape_pt_sequence),
    lat: Number(row.shape_pt_lat),
    lon: Number(row.shape_pt_lon),
  });
}
for (const id in byShape) byShape[id].sort((a, b) => a.seq - b.seq);

// Map route -> first trip
const firstTrip = {};
for (const t of trips) if (!firstTrip[t.route_id]) firstTrip[t.route_id] = t.trip_id;

// Map trip -> its stops sequence
const stopsByTrip = {};
for (const st of stopTimes) {
  if (!stopsByTrip[st.trip_id]) stopsByTrip[st.trip_id] = [];
  stopsByTrip[st.trip_id].push({ seq: Number(st.stop_sequence), stop_id: st.stop_id });
}
for (const id in stopsByTrip) stopsByTrip[id].sort((a, b) => a.seq - b.seq);

const result = routes.map((r) => {
  const tripId = firstTrip[r.route_id];
  const shapeId = trips.find((t) => t.trip_id === tripId)?.shape_id;
  const shapePts = byShape[shapeId] || [];

  // stops
  const stopSeq = stopsByTrip[tripId] || [];
  const stopObjs = stopSeq.map((s) => {
    const st = stopById[s.stop_id];
    return st
      ? {
          id: st.stop_id,
          name: st.stop_name,
          lat: Number(st.stop_lat),
          lon: Number(st.stop_lon),
        }
      : null;
  }).filter(Boolean);

  return {
    id: r.route_id,
    name: r.route_short_name || r.route_long_name,
    color: r.route_color ? `#${r.route_color}` : "#444444",
    path: shapePts.map((p) => [p.lat, p.lon]),
    stops: stopObjs,
  };
});

fs.writeFileSync(
  "sustain-osu/src/assets/ctsRoutes.json",
  JSON.stringify(result, null, 2)
);
console.log("✓ ctsRoutes.json created with", result.length, "routes & stops");
