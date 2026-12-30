/**
 * Le titre de la démo SongSurf : une boucle lofi écrite ici, calculée par le navigateur.
 * Aucun fichier audio, donc aucun droit à gérer.
 */
const BEAT = 60 / 76;
export const LOOP_SECONDS = BEAT * 16;

export type Note = { at: number; midi: number; length: number; gain: number };

const chords = [
	[53, 57, 60, 64], // Fa maj7
	[52, 55, 59, 62], // Mi m7
	[50, 53, 57, 60], // Ré m7
	[48, 52, 55, 59] // Do maj7
];
const melody: readonly (readonly [beat: number, midi: number])[] = [
	[0.5, 76], [1.5, 72], [2.5, 69], [4.5, 74], [5.5, 71], [7, 67], [8.5, 72], [9.5, 69], [10.5, 65], [12.5, 71], [13.5, 67], [15, 64]
];

export const frequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function notes(): Note[] {
	return [
		...chords.flatMap((chord, bar) => chord.map((midi, i) => ({ at: (bar * 4 + i * 0.06) * BEAT, midi, length: BEAT * 3.6, gain: 0.07 }))),
		...chords.map(([root], bar) => ({ at: bar * 4 * BEAT, midi: root - 12, length: BEAT * 3, gain: 0.16 })),
		...melody.map(([beat, midi]) => ({ at: beat * BEAT, midi, length: BEAT * 0.9, gain: 0.09 }))
	];
}

async function render(rate: number): Promise<AudioBuffer> {
	const ctx = new OfflineAudioContext(1, Math.ceil(LOOP_SECONDS * rate), rate);
	const soft = new BiquadFilterNode(ctx, { type: 'lowpass', frequency: 1800 });
	soft.connect(ctx.destination);
	for (const { at, midi, length, gain } of notes()) {
		// La boucle se referme sans claquement : chaque note s'éteint avant la fin
		const end = Math.min(at + length, LOOP_SECONDS - 0.01);
		const osc = new OscillatorNode(ctx, { type: 'triangle', frequency: frequency(midi) });
		const amp = new GainNode(ctx, { gain: 0 });
		amp.gain.setValueAtTime(0, at);
		amp.gain.linearRampToValueAtTime(gain, at + 0.03);
		amp.gain.linearRampToValueAtTime(0, end);
		osc.connect(amp).connect(soft);
		osc.start(at);
		osc.stop(end);
	}
	return ctx.startRendering();
}

/** À appeler depuis un clic (règle des navigateurs). Monte doucement ; renvoie de quoi arrêter. */
export async function playTune(): Promise<() => void> {
	const ctx = new AudioContext();
	try {
		const buffer = await render(ctx.sampleRate);
		const source = new AudioBufferSourceNode(ctx, { buffer, loop: true });
		const volume = new GainNode(ctx, { gain: 0 });
		volume.gain.linearRampToValueAtTime(0.8, ctx.currentTime + 1.5);
		source.connect(volume).connect(ctx.destination);
		source.start();
	} catch (e) {
		void ctx.close();
		throw e;
	}
	return () => void ctx.close();
}
