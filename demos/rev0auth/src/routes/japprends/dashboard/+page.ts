import { dashboard, gate } from '/src/demo/server.js';

export const load = () => { gate(); return dashboard(); };
