/**
 * Cône de visée (« menu aim ») : quand la souris file de la liste vers la fenêtre
 * de démo, les lignes traversées ne changent pas la sélection.
 */
export type Point = { x: number; y: number };
export type Box = { left: number; top: number; bottom: number };

/** Marge verticale autour de la fenêtre (px). */
export const AIM_MARGIN = 20;
/** Le cône part un peu en arrière de la souris : un départ courbe ou un tremblement reste dedans (px). */
export const AIM_SLACK = 40;

/**
 * La souris est-elle encore dans le cône ? Il part de `from` (dernier point sur la
 * ligne choisie) et s'ouvre jusqu'aux coins gauches de la fenêtre.
 */
export function isAiming(from: Point, now: Point, win: Box): boolean {
	const apex = from.x - AIM_SLACK;
	if (now.x <= apex || now.x >= win.left) return false;
	const k = (now.x - apex) / (win.left - apex);
	const top = from.y + (Math.min(win.top - AIM_MARGIN, from.y) - from.y) * k;
	const bottom = from.y + (Math.max(win.bottom + AIM_MARGIN, from.y) - from.y) * k;
	return now.y >= top && now.y <= bottom;
}
