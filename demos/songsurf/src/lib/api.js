// Le faux serveur de SongSurf : mêmes fonctions et mêmes réponses que le vrai api.js,
// tout en mémoire. Rien n'est téléchargé, rien ne sort du navigateur.
import { cover, FOUND, LIBRARY, RUNNING, SAMPLES } from '/src/demo/music.js';
import { quest, wait } from '/src/demo/boot.js';

quest('quest-songsurf');

const SONG_MS = 3800; // durée d'un faux téléchargement

// Ancienne visite : la démo repart toujours du même point
try { for (const k of ['ssf.lib.tree', 'ssf.lib.todo', 'ssf.meta.imgv']) localStorage.removeItem(k); } catch { /* navigation privée */ }

const fail = (message) => { throw new Error(message); };
const clean = (s) => String(s).replaceAll('/', '-').trim();
const folderOf = (s) => `${s.artist}/${s.album}`;
const pathOf = (s) => `${folderOf(s)}/${s.file}.mp3`;
const inside = (s, folder) => folderOf(s) === folder || s.artist === folder;

// ── Bibliothèque : une liste de titres, les dossiers en découlent ──
const toSongs = (a) => a.titles.map((title, i) => ({
	artist: clean(a.artist), album: clean(a.album), file: clean(title),
	tags: { title, artist: a.artist, album: a.album, album_artist: a.artist, year: a.year, genre: a.genre, track_number: `${i + 1}/${a.titles.length}` }
}));
let songs = LIBRARY.flatMap(toSongs);
const covers = new Map(); // images choisies par le visiteur
const picture = new Map();

function put(song) {
	songs = [...songs.filter((s) => pathOf(s) !== pathOf(song)), song];
}
const find = (path) => songs.find((s) => pathOf(s) === path) ?? fail('Fichier MP3 introuvable');
const list = (v) => String(v ?? '').split(';').map((x) => x.trim()).filter(Boolean);
const compare = new Intl.Collator('fr', { numeric: true }).compare;

function albumsOf(artist) {
	return [...new Set(songs.filter((s) => s.artist === artist).map((s) => s.album))].sort(compare);
}
function status(artist, album) {
	const of = songs.filter((s) => s.artist === artist && s.album === album);
	return {
		path: `${artist}/${album}`, name: album, tracks: of.length,
		missing: { genre: of.filter((s) => !s.tags.genre).length, year: of.filter((s) => !s.tags.year).length, track_number: of.filter((s) => !s.tags.track_number).length },
		genres: [...new Set(of.flatMap((s) => list(s.tags.genre)))]
	};
}

/** Album incomplet au départ, complet maintenant : la quête est faite. */
const incomplete = (s) => { const { missing } = status(s.artist, s.album); return !!(missing.genre || missing.year || missing.track_number); };
function filling(song, change) {
	const before = incomplete(song);
	change();
	if (before && !incomplete(song)) quest('quest-fill');
}

// ── File de téléchargement : elle avance avec l'horloge ──
let nextId = 1;
let current = null; // { job, song, started }
const job = (album, done = 0) => {
	const all = toSongs(album);
	return { id: `demo-${nextId++}`, album: album.album, artist: album.artist, total: all.length, waiting: all.slice(done) };
};
let history = [];
const record = (song, at = Date.now()) => {
	history = [{ id: nextId++, status: 'done', title: song.tags.title, artist: song.tags.artist, album: song.tags.album, file_path: song.video ? `${song.artist}/${song.file}.mp4` : pathOf(song), error: '', can_retry: false, created_at: new Date(at).toISOString() }, ...history];
};

// À l'ouverture, un album est déjà en route
const DONE = 2;
let jobs = [job(RUNNING, DONE)];
for (const song of toSongs(RUNNING).slice(0, DONE)) { put(song); record(song); }

function advance() {
	const now = Date.now();
	if (current && now - current.started >= SONG_MS) {
		if (!current.song.video) put(current.song);
		record(current.song);
		if (current.job.added) quest('quest-download');
		current = null;
		jobs = jobs.filter((j) => j.waiting.length);
	}
	if (!current && jobs.length) {
		// Le dernier ajout passe devant : le visiteur voit tout de suite le sien
		const j = jobs.at(-1);
		current = { job: j, song: j.waiting.shift(), started: now };
	}
}

const same = (x) => asSongMeta(x.song);
const asSongMeta = (s) => ({ title: s.tags.title, artist: s.tags.artist, album: s.tags.album });

// ── Bouton « Coller » : il colle un lien d'exemple au lieu du presse-papiers ──
let pasted = 0;
const clipboard = navigator.clipboard ?? {};
Object.defineProperty(clipboard, 'readText', { configurable: true, value: async () => SAMPLES[pasted++ % SAMPLES.length].url });
if (!navigator.clipboard) Object.defineProperty(navigator, 'clipboard', { configurable: true, value: clipboard });

const answer = async (fn, ms = 120) => { await wait(ms); return fn(); };

export const api = {
	me: () => answer(() => ({ sub: 'demo', pseudo: 'demo', role: 'admin', home_url: `${location.origin}/demo/rev0auth/home/friend`, version: 'démo' })),

	getStatus: () => answer(() => {
		advance();
		const waiting = jobs.flatMap((j) => j.waiting);
		return {
			in_progress: !!current, is_mine: true, batch_active: false,
			current_download: current ? { metadata: same(current) } : null,
			current_percent: current ? Math.min(99, ((Date.now() - current.started) / SONG_MS) * 100) : 0,
			history_last_id: history[0]?.id ?? 0, queue_size: waiting.length, pending: waiting.map(asSongMeta),
			daily_limit: 0, daily_left: null, worker: { songs_before_mine: null, owner: null, current: null },
			jobs: jobs.map((j) => {
				const active = current?.job === j;
				return { job_id: j.id, total: j.total, remaining: j.waiting.length + (active ? 1 : 0), album: j.total > 1 ? j.album : '', artist: j.artist, title: (active ? current.song : j.waiting[0])?.tags.title, active };
			})
		};
	}, 0),

	getLibrary: () => answer(() => ({
		success: true,
		artists: [...new Set(songs.map((s) => s.artist))].sort(compare).map((artist) => ({
			name: artist, path: artist, has_picture: picture.has(artist),
			albums: albumsOf(artist).map((album) => ({
				name: album, path: `${artist}/${album}`,
				songs: songs.filter((s) => s.artist === artist && s.album === album).map((s) => ({ name: `${s.file}.mp3`, path: pathOf(s) }))
			}))
		}))
	})),

	extract: (url) => answer(() => {
		const a = SAMPLES.find((s) => s.url === url) ?? fail('La démo ne connaît que ses exemples. Appuie sur le gros bouton : il en colle un.');
		const base = { success: true, thumbnail_url: cover(a.album), artist: a.artist, year: a.year };
		if (a.titles.length === 1) return { ...base, title: a.titles[0], album: a.album, artists: [a.artist], video_title: `${a.artist}, ${a.titles[0]}`, channel: a.artist, duration: 900 };
		return { ...base, is_playlist: true, type: 'album', title: a.album, songs: a.titles.map((title) => ({ title, artist: a.artist })) };
	}, 1100),

	download: (p) => answer(() => {
		const known = SAMPLES.find((s) => s.url === p.url);
		const next = job({ artist: p.artist, album: p.album || p.title, year: p.year ?? '', genre: known?.genre ?? '', titles: [p.title] });
		next.added = true;
		if (p.video) next.waiting[0].video = true;
		jobs = [...jobs, next];
		return { success: true, queue_size: 1 };
	}),
	downloadPlaylist: ({ playlist_metadata: m }) => answer(() => {
		const next = job({ artist: m.artist || m.title, album: m.title, year: m.year, genre: 'Classical', titles: m.songs.map((s) => s.title) });
		next.added = true;
		jobs = [...jobs, next];
		return { success: true, added: m.songs.length, total: m.songs.length };
	}),
	cancelJob: (id) => answer(() => {
		if (current?.job.id === id) current = null;
		jobs = jobs.filter((j) => j.id !== id);
		return { success: true };
	}),

	history: () => answer(() => ({ success: true, entries: history })),
	historyRetry: () => answer(() => ({ success: true, retried: 0 })),
	historyDelete: (what) => answer(() => {
		history = what.all ? [] : history.filter((h) => !what.ids.includes(h.id));
		return { success: true };
	}),

	// Réservé aux membres, le compte de démo est admin
	prepareZip: () => answer(() => fail('Pas dans la démo.')),
	zipStatus: () => answer(() => ({ status: 'idle' })),

	moveSong: (source, folder) => answer(() => {
		const s = find(source);
		const [artist, album] = folder.split('/');
		songs = songs.filter((x) => x !== s);
		const moved = { ...s, artist, album, tags: { ...s.tags, album, album_artist: artist, artist: [artist, ...list(s.tags.artist).filter((x) => x !== s.artist && x !== artist)].join('; ') } };
		put(moved);
		return { success: true, final_path: pathOf(moved) };
	}),
	moveFolder: (folder, artist) => answer(() => {
		const album = folder.split('/')[1];
		if (albumsOf(artist).includes(album)) fail('Album déjà dans cet artiste');
		songs = songs.map((s) => (folderOf(s) === folder ? { ...s, artist, tags: { ...s.tags, artist, album_artist: artist } } : s));
		return { success: true, new_path: `${artist}/${album}` };
	}),
	deleteFolder: (folder) => answer(() => {
		const before = songs.length;
		songs = songs.filter((s) => !inside(s, folder));
		return { success: true, deleted_songs: before - songs.length };
	}),
	deleteSong: (path) => answer(() => {
		const s = find(path);
		songs = songs.filter((x) => x !== s);
		return { success: true, removed_album: !songs.some((x) => folderOf(x) === folderOf(s)) };
	}),

	getFolderCoverUrl: (folder) => covers.get(folder) ?? cover(folder.split('/')[1]),
	getArtistPictureUrl: (artist) => picture.get(artist) ?? '',
	uploadAlbumCover: (folder, file) => answer(() => { covers.set(folder, URL.createObjectURL(file)); return { success: true }; }),
	uploadArtistCover: (artist, file) => answer(() => { picture.set(artist, URL.createObjectURL(file)); return { success: true }; }),

	albumTracks: (folder) => answer(() => ({
		success: true,
		tracks: songs.filter((s) => folderOf(s) === folder).map((s) => ({ path: pathOf(s), name: `${s.file}.mp3`, title: s.tags.title, track_number: s.tags.track_number, artists: list(s.tags.artist), year: s.tags.year, genres: list(s.tags.genre) }))
	})),
	songMeta: (path) => answer(() => {
		const s = find(path);
		const n = s.file.length;
		return {
			success: true, path, id3: { ...s.tags, has_embedded_cover: true, custom_tags: {} },
			audio: { duration_fmt: `${2 + (n % 4)}:${String((n * 7) % 60).padStart(2, '0')}`, duration_s: (2 + (n % 4)) * 60 + ((n * 7) % 60), bitrate_kbps: 320, sample_rate: 44100, channels: 2, mode: 'Stéréo' },
			has_album_cover: true, cover_files: ['cover.jpg'], file: { name: `${s.file}.mp3`, size_mb: 8.4 }
		};
	}),
	saveSongMeta: (path, tags) => answer(() => { const s = find(path); filling(s, () => { s.tags = { ...s.tags, ...tags }; }); return { success: true }; }),
	saveAlbumTags: (folder, { album, ...tags }) => answer(() => {
		const [artist, old] = folder.split('/');
		const name = album ? clean(album) : old;
		if (name !== old && albumsOf(artist).includes(name)) fail('Un album porte déjà ce nom');
		if (name !== old && !covers.has(folder)) covers.set(`${artist}/${name}`, cover(old));
		const hit = songs.filter((s) => folderOf(s) === folder);
		if (hit.length) filling(hit[0], () => { for (const s of hit) { s.album = name; s.tags = { ...s.tags, ...tags, ...(album ? { album } : {}) }; } });
		if (covers.has(folder) && name !== old) covers.set(`${artist}/${name}`, covers.get(folder));
		return { success: true, path: `${artist}/${name}`, updated: hit.length, errors: [] };
	}),
	albumStatus: (artist) => answer(() => ({ success: true, albums: albumsOf(artist).map((al) => status(artist, al)) })),
	todo: () => answer(() => ({
		success: true,
		albums: [...new Set(songs.map((s) => s.artist))].flatMap((artist) => albumsOf(artist).map((al) => ({ ...status(artist, al), artist, artist_path: artist })))
			.filter((a) => a.missing.genre || a.missing.year || a.missing.track_number)
	})),
	renumberAlbum: (folder, paths) => answer(() => {
		paths.forEach((p, i) => { const s = find(p); s.tags = { ...s.tags, track_number: `${i + 1}/${paths.length}` }; });
		return { success: true, total: paths.length };
	}),
	setArtistGenre: (artist, genre) => answer(() => {
		const hit = songs.filter((s) => s.artist === artist);
		for (const s of hit) s.tags = { ...s.tags, genre };
		return { success: true, updated: hit.length, errors: [] };
	}),
	auditArtist: (artist) => answer(() => {
		const albums = albumsOf(artist).map((album) => {
			const of = songs.filter((s) => s.artist === artist && s.album === album);
			const found = FOUND[album] ?? {};
			const recommendations = Object.entries(found).flatMap(([field, value]) => {
				const wrong = of.filter((s) => !s.tags[field]);
				return wrong.length ? [{ id: `${album}:${field}`, field, current: '(vide)', proposed: value, reason: 'Trouvé sur iTunes', changes: wrong.map((s) => ({ path: pathOf(s), value })) }] : [];
			});
			return { path: `${artist}/${album}`, name: album, itunes: { found: true, year: found.year ?? of[0].tags.year, track_count: of.length }, recommendations, warnings: [] };
		});
		return { success: true, albums, artist_warnings: [], total_recommendations: albums.reduce((n, a) => n + a.recommendations.length, 0) };
	}, 1200),
	auditApply: (changes) => answer(() => {
		for (const c of changes) { const s = find(c.path); filling(s, () => { s.tags = { ...s.tags, [c.field]: c.value }; }); }
		return { success: true, applied: changes.length, errors: [] };
	})
};
