import { gate, auditEntries } from '/src/demo/server.js';

export const load = () => { gate(); return { entries: auditEntries() }; };
