import { gate, services } from '/src/demo/server.js';

export const load = () => { gate(); return { state: services() }; };
