// Edit navigation and social links here. All pages use this single source of truth.
export const brand = {
  name: 'Cinecult Magazine',
  tagline: 'A home for cinema beyond the present.',
  youtube: 'https://www.youtube.com/@Cinecult-magazine',
  facebook: 'https://www.facebook.com/cinecultmagazine',
  instagram: 'https://www.instagram.com/cinecultmagazine/',
};

export const eras = [
  { slug: 'silent-films', name: 'Silent Films', note: 'The cinema before sound changed everything', decade: false },
  ...['1930s','1940s','1950s','1960s','1970s','1980s','1990s','2000s','2010s','2020s'].map(name => ({ slug: name, name, note: `Explore films from the ${name}`, decade: true }))
];

export const navigation = [
  { label: 'Film Reviews', href: '/film-reviews/', children: eras.map(e => ({label: e.name, href: `/film-reviews/${e.slug}/`})) },
  { label: 'Short Films', href: '/short-films/' },
  { label: 'Interviews', href: '/interviews/' },
  { label: 'Merch', href: '/merch/' },
  { label: 'About Us', href: '/about/' },
];
