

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
		const id = formData.get('id');
		const state = Number(formData.get('state'));

		if (!id || Number.isNaN(state) || ![0, 1, 2].includes(state)) {
			return { success: false, message: 'Ongeldige optie.' };
		}

		const token = await directusAuth();
		const res = await fetch(`${DIRECTUS_URL}/items/activiteit/${id}`, {
			method: 'PATCH',
			headers: {
				Authorization: token,
				'Content-Type': 'application/json'
			},
			body: JSON.stringify({ state })
		});

		if (!res.ok) {
			return { success: false, message: 'Optie opslaan is mislukt. Probeer het opnieuw!' };
		}

		return { success: true, message: 'Optie opgeslagen!' };
	}
};

