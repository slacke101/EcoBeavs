import { ref } from "vue";

const BASE = "https://b2g6tq7cpax2zq6u3ngemubdki0shark.lambda-url.us-west-2.on.aws/epa/watershed";

export function useWatershed() {
  const geojson = ref(null);
  const loading = ref(false);
  const error = ref(null);

  async function fetchWatershed(comid) {
    if (!comid) return;
    loading.value = true;
    error.value = null;
    try {
      const url = `${BASE}?pnavigationtype=UT&pstartcomid=${comid}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status);
      geojson.value = await res.json();
    } catch (e) {
      error.value = e;
      console.error(e);
    } finally {
      loading.value = false;
    }
  }

  async function fetchByLatLon(lat, lon) {
    const idxUrl = `${BASE.replace('/watershed','/indexing')}?pLatitude=${lat}&pLongitude=${lon}`;
    try {
      const idx = await (await fetch(idxUrl)).json();
      const comid = idx.outputidentifier;
      if (comid) await fetchWatershed(comid);
      else throw new Error("No stream nearby");
    } catch (e) { error.value = e; console.error(e);}  
  }

  return { geojson, loading, error, fetchWatershed, fetchByLatLon };
}
