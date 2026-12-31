import { gate, journal } from '/src/demo/server.js';

export const load = () => { gate(); return journal(); };
