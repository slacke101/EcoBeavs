import fs from "fs";

exports.handler = async (event = {}) => {
  try {
    // Proxy EPA watershed delineation
    if (event.rawPath && event.rawPath.startsWith("/epa/watershed")) {
      const qs = new URLSearchParams(event.queryStringParameters || {}).toString();
      const url = `https://api.epa.gov/waters/v1/drainageareadelineation?${qs}&api_key=${process.env.EPA_KEY}`;
      const r = await fetch(url);
      const raw = await r.json();
      // extract simple meta
      const meta = {
        area_km2: raw?.outputarea ?? null,
        huc8: raw?.ouputhuc ?? null,
        comid: raw?.inputidentifier ?? null,
      };
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ geojson: raw, meta }),
      };
    }
    if (event.rawPath && event.rawPath.startsWith("/epa/indexing")) {
      const qs = new URLSearchParams(event.queryStringParameters || {}).toString();
      const url = `https://api.epa.gov/waters/v1/indexing?${qs}&api_key=${process.env.EPA_KEY}`;
      const r = await fetch(url);
      const body = await r.text();
      return { statusCode: r.status, headers: { "Content-Type": r.headers.get("content-type")||"application/json" }, body };
    }

    if (event.rawPath && event.rawPath.startsWith("/energy/carbon")) {
      const qs = new URLSearchParams(event.queryStringParameters || {}).toString();
      const url = `https://carbon-api.energyweb.org/region/${qs || 'NW'}`;
      const r = await fetch(url);
      const body = await r.text();
      return { statusCode: r.status, headers: { "Content-Type": r.headers.get("content-type")||"application/json" }, body };
    }

    if (event.rawPath && event.rawPath.startsWith("/energy/charts")) {
      const region = event.queryStringParameters?.region || 'US_OR';
      const url = `https://api.energy-charts.info/region/${region}/today.json`;
      const r = await fetch(url);
      const body = await r.text();
      return { statusCode: r.status, headers: { "Content-Type": r.headers.get("content-type")||"application/json" }, body };
    }

    if (event.rawPath && event.rawPath.startsWith("/climatiq")) {
      const qs = new URLSearchParams(event.queryStringParameters || {}).toString();
      const url = `https://api.climatiq.io/v1/emissions?${qs}`;
      const r = await fetch(url, {
        headers: { Authorization: `Bearer ${process.env.CLIMATIQ_KEY}` },
      });
      const body = await r.text();
      return {
        statusCode: r.status,
        headers: { "Content-Type": r.headers.get("content-type") || "application/json" },
        body,
      };
    }
    // ... existing main handler logic ...
  } catch (err) {
    // ... existing error response ...
  }
};
