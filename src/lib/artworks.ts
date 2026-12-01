export const filters = ['All', 'Full Render', 'Full-body', 'Half-body', 'Portrait', 'Complex BG', 'Simple BG', 'Sketch', 'Character design', 'OC'] as const;

export type Filter = (typeof filters)[number];
type Tag = Exclude<Filter, 'All'>;

type Artwork = {
	id: string;
	title: string;
	date: string;
	alt: string;
	position?: string;
	tags: Tag[];
};

const archive: Artwork[] = [
	{ id: 'painted-window', title: 'A View Through the Frame', date: '2026-12-01', alt: 'A framed painting of a lavender-haired figure among flowers', tags: ['Full Render', 'Half-body', 'Complex BG'] },
	{ id: 'light-reference', title: 'l0vpreslava · Outfit Study', date: '2026-12-01', alt: 'Full-body character sketch in a white and pale blue outfit', tags: ['Sketch', 'Full-body', 'Character design', 'Simple BG', 'OC'] },
	{ id: 'dark-reference', title: 'l0vpre · Maid Outfit', date: '2026-12-01', alt: 'Full-body reference with a black-and-white maid dress and raspberry hair accents', tags: ['Full Render', 'Full-body', 'Character design', 'Simple BG', 'OC'] },
	{ id: 'ribbons', title: 'Pink Ribbons', date: '2026-11-29', alt: 'A brown-haired character in a pale ruffled outfit against pink stripes', position: '50% 27%', tags: ['Full Render', 'Half-body', 'Simple BG'] },
	{ id: 'duo', title: 'l0vpre · Duo', date: '2026-11-14', alt: 'Two characters layered together in dark outfits on a pale blue ground', tags: ['Full Render', 'Full-body', 'Simple BG', 'OC'] },
	{ id: 'dark-hoodie', title: 'l0vpre · Hoodie Outfit', date: '2026-11-13', alt: 'Standing character with raspberry hair accents in a black hoodie and tights', tags: ['Full Render', 'Full-body', 'Character design', 'Simple BG', 'OC'] },
	{ id: 'dark-bunny', title: 'l0vpre · Bunny Outfit', date: '2026-11-13', alt: 'Standing character wearing tall black bunny ears and patent black shoes', tags: ['Full Render', 'Full-body', 'Character design', 'Simple BG', 'OC'] },
	{ id: 'daylight', title: 'Blue in Afternoon Light', date: '2026-10-21', alt: 'A blue-haired character with cat ears in a sunlit room full of pale blue accents', position: '42% 50%', tags: ['Full Render', 'Full-body', 'Complex BG'] },
	{ id: 'cyber-collage', title: 'Cyber Collage', date: '2026-10-21', alt: 'Lavender-haired character framed by red and blue graphic stickers', tags: ['Full Render', 'Half-body', 'Complex BG'] },
	{ id: 'crimson-slacks', title: 'Crimson Slacks', date: '2026-08-21', alt: 'Brown-haired character wearing glasses, a white shirt, and crimson trousers', position: '50% 35%', tags: ['Full Render', 'Half-body', 'Simple BG'] },
	{ id: 'winter-ribbon', title: 'Winter Ribbon', date: '2026-07-16', alt: 'Blue-haired character in red-and-white winter clothing holding a curled ribbon', position: '50% 30%', tags: ['Full Render', 'Half-body'] },
	{ id: 'lavender-bunny', title: 'Lavender Bunny', date: '2026-03-13', alt: 'A standing lavender-haired character with bunny ears on a white ground', tags: ['Full Render', 'Full-body', 'Character design', 'Simple BG'] },
	{ id: 'lounge', title: 'First Class Lounge', date: '2026-03-13', alt: 'A dark-haired character seated in a sunlit lounge with wide blue windows', position: '56% 50%', tags: ['Full Render', 'Full-body', 'Complex BG'] },
	{ id: 'moonlit', title: 'Under the Moon', date: '2026-03-13', alt: 'A pink-haired character under a deep blue night sky', position: '65% 50%', tags: ['Full Render', 'Half-body', 'Complex BG'] },
	{ id: 'boardwalk', title: 'Boardwalk Sunset', date: '2026-03-13', alt: 'A silver-haired character on a seaside boardwalk at sunset', position: '37% 50%', tags: ['Full Render', 'Half-body', 'Complex BG'] },
	{ id: 'dark-maid', title: 'l0vpre · Maid Portrait', date: '2025-07-12', alt: 'A portrait of l0vpre in a ruffled maid outfit with vivid raspberry hair accents', position: '50% 34%', tags: ['Full Render', 'Portrait', 'Half-body', 'Simple BG', 'OC'] },
	{ id: 'valkyrie', title: 'Valkyrie of the Hourglass', date: '2025-04-13', alt: 'A winged figure in an ornate red interior beneath an hourglass', tags: ['Full Render', 'Full-body', 'Complex BG'] },
	{ id: 'poolside', title: 'Poolside', date: '2025-03-13', alt: 'A dark-haired character against blue pool water', position: '50% 30%', tags: ['Full Render', 'Half-body', 'Complex BG'] }
];

export const artworks = archive.sort((first, second) => second.date.localeCompare(first.date));
