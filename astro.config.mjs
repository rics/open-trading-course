import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { LAUNCHED } from './src/lib/site.mjs';

const o = (name) => `./src/components/overrides/${name}.astro`;

export default defineConfig({
	site: 'https://rics.github.io',
	base: '/open-trading-course',
	trailingSlash: 'always',
	integrations: [
		starlight({
			title: { 'pt-BR': 'Formação Livre em Trading', en: 'Open Trading Course' },
			logo: { src: './src/assets/logo.svg', alt: '' },
			favicon: '/favicon.svg',
			defaultLocale: 'pt-br',
			locales: {
				'pt-br': { label: 'Português', lang: 'pt-BR' },
				en: { label: 'English', lang: 'en' },
			},
			tableOfContents: false,
			credits: false,
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/rics/open-trading-course' },
			],
			// Until the whole course is published, ask search engines not to index it.
			head: LAUNCHED ? [] : [{ tag: 'meta', attrs: { name: 'robots', content: 'noindex' } }],
			customCss: [
				'@fontsource-variable/bricolage-grotesque/wght.css',
				'@fontsource-variable/figtree/wght.css',
				'./src/styles/tokens.css',
				'./src/styles/site.css',
				'./src/styles/charts.css',
			],
			components: {
				Head: o('Head'),
				Sidebar: o('Sidebar'),
				Search: o('Search'),
				PageTitle: o('PageTitle'),
				Pagination: o('Pagination'),
				Footer: o('Footer'),
			},
		}),
	],
});
