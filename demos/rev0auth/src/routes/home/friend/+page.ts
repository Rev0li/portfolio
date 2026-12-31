import { base } from '/src/demo/base.js';
import { member, memberRequests } from '/src/demo/server.js';

export const load = () => ({ user: member(), requests: memberRequests(), songsurfUrl: '/demo/songsurf/', consoleUrl: `${base}/japprends` });
