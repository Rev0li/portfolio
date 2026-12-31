import { buildTasteProfiles } from '$lib/songsurf-taste.js';
import { downloads, gate } from '/src/demo/server.js';

export const load = () => {
	gate();
	const rows = downloads();
	return { ...buildTasteProfiles(rows), status: { total: rows.length, imported: 0, since: Math.min(...rows.map((r) => r.ts)) }, canImport: false };
};
