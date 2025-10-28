import { ref } from 'vue';
import axios from 'axios';

export function useFetch(url, options = {}) {
  const data = ref(null);
  const error = ref(null);
  const loading = ref(true);

  const run = async () => {
    loading.value = true;
    try {
      const res = await axios.get(url, options);
      data.value = res.data;
      error.value = null;
    } catch (e) {
      error.value = e;
      console.error(e);
    } finally {
      loading.value = false;
    }
  };

  // auto-run on composable creation
  run();

  return { data, error, loading, refetch: run };
}
