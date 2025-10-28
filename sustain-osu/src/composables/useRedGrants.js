import { ref } from 'vue';
import Papa from 'papaparse';
import redCsv from '../assets/red_grants.csv?raw';

export function useRedGrants() {
  const years = ref([]);
  const totals = ref([]);

  const { data } = Papa.parse(redCsv, { header: true, skipEmptyLines: true });

  const YEAR_KEY = 'Final Year';
  const AMT_KEY = 'Final Tax Credit or Grant Award';

  const map = {};
  data.forEach((row) => {
    const yr = row[YEAR_KEY];
    const raw = (row[AMT_KEY] || '').replace(/[$,]/g, '');
    const amt = parseFloat(raw || 0);
    if (!yr) return;
    map[yr] = (map[yr] || 0) + amt;
  });

  years.value = Object.keys(map);
  totals.value = Object.values(map);
  return { years, totals };
}
