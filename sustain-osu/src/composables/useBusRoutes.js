import { ref, onMounted } from "vue";

// Public Lambda Function URL that returns decoded Beaver Bus routes
const ENDPOINT =
  "https://b2g6tq7cpax2zq6u3ngemubdki0shark.lambda-url.us-west-2.on.aws/";

export function useBusRoutes() {
  const routes = ref([]);
  const loading = ref(true);
  const error = ref(null);

  onMounted(async () => {
    try {
      const res = await fetch(ENDPOINT);
      if (!res.ok) throw new Error(`API error ${res.status}`);
      routes.value = await res.json();
    } catch (e) {
      error.value = e;
      console.error(e);
    } finally {
      loading.value = false;
    }
  });

  return { routes, loading, error };
}
