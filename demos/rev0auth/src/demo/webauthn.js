// La démo ne demande aucune vraie clé : elle attend le temps d'un geste.
import { wait } from './boot.js';

export const startAuthentication = async () => { await wait(2200); return { demo: true }; };
export const startRegistration = startAuthentication;
