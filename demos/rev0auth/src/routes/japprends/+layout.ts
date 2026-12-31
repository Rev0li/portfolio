import { keyTouched, shell } from '/src/demo/server.js';

// `url` lu exprès : le cadre se recharge en changeant de page, donc après la clé
export const load = ({ url }) => ({ shell: url && keyTouched() ? shell() : null });
