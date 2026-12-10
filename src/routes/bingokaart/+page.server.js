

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
	save: async ({ request }) => {
		const formData = await request.formData();

		const activiteiten = await getActiviteiten('id,label,state');

		const errors = [];
		for (const [i, a] of activiteiten.entries()) {
			const state = Number(formData.get(`state-${i}`) ?? a.state ?? 0);
			const token = await directusAuth();
			const res = await fetch(`${DIRECTUS_URL}/items/activiteit/${a.id}`, {
				method: 'PATCH',
				headers: {
					Authorization: token,
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ state })
			});
			if (!res.ok) errors.push(a.id);
		}

		if (errors.length > 0) {
			return { success: false, message: 'Opslaan bingokaart is mislukt. Probeer het opnieuw!' };
		}

		return { success: true, message: 'Bingokaart opgeslagen!' };
	}
};

