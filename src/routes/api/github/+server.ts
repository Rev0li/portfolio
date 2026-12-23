import { json } from '@sveltejs/kit';
import { site } from '$lib/site';
import { cached, githubStats, keepLast, type GithubStats } from '$lib/server/github';

// Au plus une lecture toutes les 10 minutes, quel que soit le nombre de visiteurs.
let last: GithubStats | null = null;
const stats = cached(10 * 60_000, async () => (last = keepLast(last, await githubStats(site.githubUser, new Date()))));

export async function GET() {
	return json(await stats(), { headers: { 'cache-control': 'public, max-age=300' } });
}
