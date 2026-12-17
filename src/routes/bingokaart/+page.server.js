import { DIRECTUS_EMAIL, DIRECTUS_PASSWORD, DIRECTUS_URL } from '$env/static/private';

async function directusAuth() {
	const loginRes = await fetch(`${DIRECTUS_URL}/auth/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ email: DIRECTUS_EMAIL, password: DIRECTUS_PASSWORD })
	});
	const { data } = await loginRes.json();
	return `Bearer ${data.access_token}`;
}

async function getActiviteiten(fields) {
	const token = await directusAuth();
	const res = await fetch(`${DIRECTUS_URL}/items/activiteit?limit=100&fields=${fields}`, {
		headers: { Authorization: token }
	});
	return (await res.json()).data;
}

export async function load() {
	const activiteiten = await getActiviteiten('id,label,state');
	return { activiteiten };
}

export const actions = {
	updateState: async ({ request }) => {
		const formData = await request.formData();
		const updates = [];

		// Ondersteuning voor het huidige fetch-verzoek
		const legacyId = formData.get('id');
		const legacyState = formData.get('state');
		if (legacyId && legacyState !== null) {
			updates.push({ id: legacyId, state: Number(legacyState) });
		}

		// Eén formulier met een unieke radio-groep per activiteit
		for (const [name, value] of formData.entries()) {
			if (!name.startsWith('state-')) continue;
			updates.push({ id: name.slice('state-'.length), state: Number(value) });
		}

		if (!updates.length || updates.some(({ id, state }) => !id || ![0, 1, 2].includes(state))) {
			return { success: false, message: 'Ongeldige optie.' };
		}

		const token = await directusAuth();
		const results = await Promise.all(
			updates.map(({ id, state }) =>
				fetch(`${DIRECTUS_URL}/items/activiteit/${id}`, {
					method: 'PATCH',
					headers: {
						Authorization: token,
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({ state })
				})
			)
		);

		if (results.some((res) => !res.ok)) {
			return { success: false, message: 'Optie opslaan is mislukt. Probeer het opnieuw!' };
		}

		return { success: true };
	}
};

