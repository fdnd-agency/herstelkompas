export async function load({ url, fetch, isDataRequest }) {

  const sortering = url.searchParams.get('sort');
  const periode = url.searchParams.get('periode');

  const volgorde = sortering === 'oudste' ? 'datum' : '-datum';

  let apiUrl = `https://fdnd-agency.directus.app/items/behandeling?sort=${volgorde}`;

  if (periode) {
    const datum = new Date();

    datum.setMonth(datum.getMonth() - Number(periode));

    apiUrl += `&filter[datum][_gte]=${datum.toISOString()}`;
  }

  async function getBehandelingen() {
    try {
      const res = await fetch(apiUrl);

      if (!res.ok) {
        throw new Error('Behandelingen laden mislukt');
      }

      const json = await res.json();

      return {
        behandelingen: json.data,
        status: 'success'
      };

    } catch (error) {
      console.error(error);

      return {
        behandelingen: [],
        status: 'error'
      };
    }
  }

return {
  resultaat: isDataRequest
    ? getBehandelingen()
    : await getBehandelingen(),
  periode,
  sortering
};
}