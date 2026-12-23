/**
 * Chiffres GitHub de « Comment je travaille » : dépôts publics seulement,
 * lus par l'API de recherche sans jeton. Sortie publique = des nombres.
 */

export type GithubStats = { prsMerged: number | null; commitsMonth: number | null };

/** Nombre de résultats d'une recherche GitHub ; null si GitHub refuse ou ne répond pas. */
export async function count(kind: 'issues' | 'commits', query: string, fetchFn: typeof fetch = fetch): Promise<number | null> {
	try {
		const res = await fetchFn(`https://api.github.com/search/${kind}?q=${query}&per_page=1`, {
			headers: { accept: 'application/vnd.github+json', 'user-agent': 'portfolio-rev0li' },
			signal: AbortSignal.timeout(5000)
		});
		if (!res.ok) return null;
		const data = (await res.json()) as { total_count?: unknown };
		return typeof data.total_count === 'number' ? data.total_count : null;
	} catch {
		return null;
	}
}

export async function githubStats(user: string, today: Date, fetchFn: typeof fetch = fetch): Promise<GithubStats> {
	const who = `author:${encodeURIComponent(user)}+is:public`;
	const since = new Date(today.getTime() - 30 * 86_400_000).toISOString().slice(0, 10);
	const [prsMerged, commitsMonth] = await Promise.all([
		count('issues', `is:pr+is:merged+${who}`, fetchFn),
		count('commits', `${who}+committer-date:>=${since}`, fetchFn)
	]);
	return { prsMerged, commitsMonth };
}

/** Un chiffre que GitHub ne donne plus garde sa dernière valeur connue. */
export function keepLast(last: GithubStats | null, next: GithubStats): GithubStats {
	return { prsMerged: next.prsMerged ?? last?.prsMerged ?? null, commitsMonth: next.commitsMonth ?? last?.commitsMonth ?? null };
}

/**
 * Cache en mémoire : une seule mesure à la fois, réutilisée pendant `ttlMs`.
 * Un visiteur ne peut donc pas déclencher des rafales de requêtes vers GitHub.
 */
export function cached<T>(ttlMs: number, load: () => Promise<T>, now: () => number = Date.now) {
	let value: { at: number; data: T } | null = null;
	let pending: Promise<T> | null = null;
	return async (): Promise<T> => {
		if (value && now() - value.at < ttlMs) return value.data;
		pending ??= load()
			.then((data) => {
				value = { at: now(), data };
				return data;
			})
			.finally(() => (pending = null));
		return pending;
	};
}
