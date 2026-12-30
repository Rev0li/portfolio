import { describe, expect, it } from 'vitest';
import { isAiming } from './aim';

const win = { left: 800, top: 200, bottom: 600 };
const from = { x: 400, y: 300 };

describe('isAiming', () => {
	it('vrai en diagonale vers le bas de la fenêtre', () => {
		expect(isAiming(from, { x: 600, y: 440 }, win)).toBe(true);
	});
	it('vrai en diagonale vers le haut', () => {
		expect(isAiming({ x: 400, y: 550 }, { x: 600, y: 400 }, win)).toBe(true);
	});
	it('tolère un petit tremblement au départ', () => {
		expect(isAiming(from, { x: 396, y: 308 }, win)).toBe(true);
	});
	it('faux quand la souris descend tout droit vers une autre ligne', () => {
		expect(isAiming(from, { x: 402, y: 380 }, win)).toBe(false);
	});
	it('faux si la souris recule vers la gauche', () => {
		expect(isAiming(from, { x: 340, y: 310 }, win)).toBe(false);
	});
	it('faux une fois la fenêtre atteinte', () => {
		expect(isAiming(from, { x: 820, y: 310 }, win)).toBe(false);
	});
});
