// Remplace `$app/state` : l'appli voit ses adresses habituelles, sans /demo/<appli>.
import { page as real } from '$app/state';
import { strip } from './navigation.js';

export { updated, navigating } from '$app/state';
export const page = {
	get url() { return strip(real.url); },
	get state() { return real.state; },
	get data() { return real.data; },
	get params() { return real.params; },
	get status() { return real.status; },
	get error() { return real.error; }
};
