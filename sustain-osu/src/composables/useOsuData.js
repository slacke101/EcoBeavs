import { ref, watch, onMounted } from "vue";

const BASE = "https://b2g6tq7cpax2zq6u3ngemubdki0shark.lambda-url.us-west-2.on.aws/";

export function useOsuData(filters = ref({})) {
  const routes = ref([]);
  const locations = ref([]);
  const loading = ref(false);
  const error = ref(null);

  async function load() {
    loading.value = true;
    error.value = null;
    try {
      const qs = new URLSearchParams(filters.value).toString();
      const url = qs ? `${BASE}?${qs}` : BASE;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`API ${res.status}`);
      const json = await res.json();
      routes.value = json.routes ?? [];
      locations.value = json.locations ?? [];
    } catch (e) {
      error.value = e;
      console.error(e);
    } finally {
      loading.value = false;
    }
  }

  onMounted(load);
  watch(filters, load, { deep: true });

  return { routes, locations, loading, error };
}
