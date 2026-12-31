// La musique de la démo : seulement des œuvres du domaine public. Aucun son n'est
// téléchargé ni joué, il n'y a que des titres.
export const LIBRARY = [
	{ artist: 'Erik Satie', album: 'Gymnopédies', year: '1888', genre: 'Classical', titles: ['Gymnopédie n° 1', 'Gymnopédie n° 2', 'Gymnopédie n° 3'] },
	// Sans année ni genre : de quoi essayer « À remplir »
	{ artist: 'Erik Satie', album: 'Gnossiennes', year: '', genre: '', titles: ['Gnossienne n° 1', 'Gnossienne n° 2', 'Gnossienne n° 3'] },
	{ artist: 'Claude Debussy', album: 'Suite bergamasque', year: '1905', genre: 'Classical', titles: ['Prélude', 'Menuet', 'Clair de lune', 'Passepied'] },
	{ artist: 'Claude Debussy', album: 'Deux arabesques', year: '1891', genre: 'Classical', titles: ['Première arabesque', 'Deuxième arabesque'] },
	{ artist: 'Frédéric Chopin', album: 'Nocturnes, op. 9', year: '1832', genre: 'Classical', titles: ['Nocturne n° 1', 'Nocturne n° 2', 'Nocturne n° 3'] },
	{ artist: 'Johann Sebastian Bach', album: 'Suite pour violoncelle n° 1', year: '1720', genre: 'Classical', titles: ['Prélude', 'Allemande', 'Courante', 'Sarabande', 'Menuets', 'Gigue'] },
	{ artist: 'Scott Joplin', album: 'Ragtimes', year: '1902', genre: 'Jazz', titles: ['Maple Leaf Rag', 'The Entertainer', 'Solace'] }
];

/** L'album en cours de téléchargement à l'ouverture. */
export const RUNNING = {
	artist: 'Antonio Vivaldi', album: 'Les Quatre Saisons', year: '1725', genre: 'Classical',
	titles: ['Le Printemps, Allegro', 'Le Printemps, Largo', 'Le Printemps, Danse pastorale', 'L’Été, Allegro non molto', 'L’Été, Adagio', 'L’Été, Presto', 'L’Automne, Allegro', 'L’Automne, Adagio molto', 'L’Automne, Allegro final', 'L’Hiver, Allegro non molto', 'L’Hiver, Largo', 'L’Hiver, Allegro final']
};

/** Ce que colle le bouton « Coller le lien copié », à tour de rôle. */
export const SAMPLES = [
	{ url: 'https://music.youtube.com/watch?v=demo-bolero', artist: 'Maurice Ravel', album: 'Boléro', year: '1928', genre: 'Classical', titles: ['Boléro'] },
	{
		url: 'https://music.youtube.com/playlist?list=demo-carnaval', artist: 'Camille Saint-Saëns', album: 'Le Carnaval des animaux', year: '1886', genre: 'Classical',
		titles: ['Marche royale du lion', 'Poules et coqs', 'Hémiones', 'Tortues', 'L’Éléphant', 'Kangourous', 'Aquarium', 'Personnages à longues oreilles', 'Le Coucou au fond des bois', 'Volière', 'Pianistes', 'Fossiles', 'Le Cygne', 'Finale']
	},
	{ url: 'https://music.youtube.com/watch?v=demo-peer-gynt', artist: 'Edvard Grieg', album: 'Peer Gynt', year: '1876', genre: 'Classical', titles: ['Au matin'] }
];

/** Ce que « Vérifier avec iTunes » retrouve pour l'album incomplet. */
export const FOUND = { Gnossiennes: { year: '1893', genre: 'Classical' } };

// ── Pochettes dessinées ──
const C = { ink: '#1C1A1B', turq: '#00CFC1', rose: '#E8B7C4', ocre: '#E3B262', cream: '#F6F1E7', night: '#24304A', green: '#7FB69A', red: '#D9694F' };
const ART = {
	'Gymnopédies': [C.cream, `<g fill="none" stroke="${C.ink}" stroke-width="2"><circle cx="34" cy="50" r="20" fill="${C.rose}"/><circle cx="50" cy="50" r="20" fill="${C.ocre}"/><circle cx="66" cy="50" r="20" fill="${C.turq}"/></g>`],
	'Gnossiennes': [C.rose, `<path d="M50 18a32 32 0 1 0 32 32 24 24 0 0 0-24-24 18 18 0 1 0 18 18" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`],
	'Suite bergamasque': [C.night, `<circle cx="62" cy="36" r="17" fill="${C.cream}"/><g stroke="${C.turq}" stroke-width="3" stroke-linecap="round"><path d="M14 68h72M26 77h52M40 86h28"/></g>`],
	'Deux arabesques': [C.green, `<path d="M16 72q16-52 34-22t34-22M16 84q16-52 34-22t34-22" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/>`],
	'Nocturnes, op. 9': [C.ink, `<path d="M62 22a30 30 0 1 0 16 46 26 26 0 0 1-16-46Z" fill="${C.ocre}"/><g fill="${C.cream}"><circle cx="74" cy="34" r="2.5"/><circle cx="84" cy="48" r="1.8"/><circle cx="24" cy="24" r="2"/></g>`],
	'Suite pour violoncelle n° 1': [C.ocre, `<path d="M50 12v76M42 12h16" stroke="${C.ink}" stroke-width="4"/><path d="M50 34c-20 0-17 14-11 19-13 5-11 31 11 31s24-26 11-31c6-5 9-19-11-19Z" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/><path d="M50 30v46" stroke="${C.ink}" stroke-width="2"/>`],
	'Ragtimes': [C.turq, `<g stroke="${C.ink}" stroke-width="2"><path d="M14 28h72v44H14z" fill="${C.cream}"/><path d="M28 28v44M43 28v44M57 28v44M72 28v44"/></g><path d="M23 28h10v26H23zM38 28h10v26H38zM67 28h10v26H67z" fill="${C.ink}"/>`],
	'Les Quatre Saisons': [C.cream, `<path d="M0 0h50v50H0z" fill="${C.green}"/><path d="M50 0h50v50H50z" fill="${C.ocre}"/><path d="M0 50h50v50H0z" fill="${C.red}"/><path d="M50 50h50v50H50z" fill="#9CC7DE"/><circle cx="50" cy="50" r="19" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/>`],
	'Boléro': [C.red, `<g fill="none" stroke="${C.cream}" stroke-width="4"><circle cx="50" cy="50" r="8"/><circle cx="50" cy="50" r="18"/><circle cx="50" cy="50" r="28"/><circle cx="50" cy="50" r="38"/></g>`],
	'Le Carnaval des animaux': [C.ocre, `<circle cx="50" cy="52" r="33" fill="${C.red}"/><circle cx="50" cy="54" r="22" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><g fill="${C.ink}"><circle cx="42" cy="50" r="3"/><circle cx="58" cy="50" r="3"/><path d="M45 58h10l-5 6z"/></g>`],
	'Peer Gynt': [C.rose, `<circle cx="50" cy="58" r="20" fill="${C.ocre}"/><path d="M0 70 26 42l20 26 18-18 36 34v16H0Z" fill="${C.green}" stroke="${C.ink}" stroke-width="2.5"/>`]
};
export function cover(album) {
	const art = ART[album];
	if (!art) return '';
	return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${art[0]}"/>${art[1]}</svg>`);
}
