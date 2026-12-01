type Reference = {
	id: string;
	title: string;
	size: string;
};

type Character = {
	id: string;
	mood: string;
	symbol: string;
	alt: string;
	description: string;
	details: { label: string; value: string }[];
	palette: { name: string; hex: string }[];
	references: Reference[];
};

export const characters: Character[] = [
	{
		id: 'l0vpre',
		mood: 'Raspberry & midnight',
		symbol: '♡',
		alt: 'l0vpre in a black-and-white maid outfit, with a side braid and raspberry hair accents',
		description: 'The studio’s dark-theme persona wears a ruffled black-and-white maid dress, sheer stockings, and platform shoes. Raspberry bangs and a small pixel heart stand out against the dark palette.',
		details: [
			{ label: 'Hair', value: 'Brown with raspberry accents and a side braid' },
			{ label: 'Signature details', value: 'Pixel heart, black bows, and lilac ribbons' },
			{ label: 'Other outfits', value: 'Oversized hoodie and bunny outfit' }
		],
		palette: [
			{ name: 'Ink', hex: '#27232a' },
			{ name: 'Cocoa', hex: '#755955' },
			{ name: 'Raspberry', hex: '#b22d93' },
			{ name: 'Lilac', hex: '#e6b7ec' },
			{ name: 'Ivory', hex: '#f6f0eb' }
		],
		references: [
			{ id: 'dark-reference', title: 'Maid outfit', size: '492 × 1280' },
			{ id: 'dark-hoodie', title: 'Hoodie outfit', size: '975 × 2560' },
			{ id: 'dark-bunny', title: 'Bunny outfit', size: '908 × 2560' }
		]
	},
	{
		id: 'l0vpreslava',
		mood: 'Azure & daylight',
		symbol: '✧',
		alt: 'l0vpreslava in a pale blue gingham skirt with white-blue hair and mismatched stockings',
		description: 'The studio’s light-theme persona has long white hair shaded in pale blue. Her outfit layers a white top, blue gingham, mismatched stockings, and loose leg warmers.',
		details: [
			{ label: 'Hair', value: 'Long white-blue hair with a side braid' },
			{ label: 'Signature details', value: 'Small hair clips, a gingham bow, and striped stockings' },
			{ label: 'Shoes', value: 'Pale blue lace-up sneakers' }
		],
		palette: [
			{ name: 'Cloud', hex: '#fbfaf7' },
			{ name: 'Mist', hex: '#e5edf7' },
			{ name: 'Gingham', hex: '#b9d3ea' },
			{ name: 'Azure', hex: '#8fafd3' },
			{ name: 'Slate blue', hex: '#7286a2' }
		],
		references: [
			{ id: 'light-reference', title: 'Gingham outfit sketch', size: '418 × 1160' }
		]
	}
];
