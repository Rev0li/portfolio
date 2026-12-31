import { quest } from '/src/demo/boot.js';
import { keyTouched, shell } from '/src/demo/server.js';

// `url` lu exprès : le cadre se recharge en changeant de page, donc après la clé
export const load = ({ url }) => {
	if (!url || !keyTouched()) return { shell: null };
	// La console s'ouvre : quête faite, même si la clé date d'une visite précédente
	quest('quest-console');
	return { shell: shell() };
};
