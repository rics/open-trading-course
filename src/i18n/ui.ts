import type { Locale } from '../lib/course';

const ptBr = {
	module: 'Módulo',
	lesson: 'Aula',
	core: 'Núcleo comum',
	coreShort: 'núcleo',
	coreLegend: 'Núcleo comum: comece por estas',
	review: 'Quiz e prática do módulo',
	minutes: 'min de leitura',
	alsoCalled: 'Também aparece como',
	tags: 'Temas',
	before: 'Antes desta aula',
	soon: 'em produção',
	reviewed: 'Regras conferidas em',
	brazil: 'Conteúdo específico do Brasil',
	outdated: 'O original em português mudou depois desta tradução. Alguns trechos podem estar desatualizados.',
	prev: 'Aula anterior',
	next: 'Próxima aula',
	filter: 'Buscar no curso',
	filterHint: 'Digite para filtrar. Enter busca em todas as aulas.',
	filterNone: 'Nenhum título encontrado. Aperte Enter para buscar no texto das aulas.',
	courseIndex: 'Índice do curso',
	glossary: 'Glossário',
	home: 'Início',
	toggleIndex: 'Mostrar ou esconder o índice',
	searchPage: 'Buscar',
	searching: 'Buscando…',
	results: (n: number, q: string) =>
		n === 0 ? `Nada encontrado para “${q}”.` : `${n} ${n === 1 ? 'resultado' : 'resultados'} para “${q}”`,
	searchError: 'A busca não carregou. Recarregue a página para tentar de novo.',
	disclaimer:
		'Este curso é educativo e não é recomendação de investimento. Operar envolve risco de perda, inclusive de mais do que o valor depositado em produtos alavancados.',
	taxNotice:
		'Antes de tudo: procure um contador especializado para tirar suas dúvidas e cuidar da sua situação concreta. O conteúdo desta aula é apenas uma visão geral e superficial do tema, não é consultoria tributária, e as regras podem mudar.',
	play: 'Reproduzir',
	pause: 'Pausar',
	replay: 'Ver de novo',
	stepPrev: 'Passo anterior',
	stepNext: 'Próximo passo',
	step: 'Passo',
	fictional: 'Dados fictícios, criados para esta aula.',
	lessonsWritten: (n: number, total: number) => `${n} de ${total} aulas publicadas`,
	lessonsCount: (n: number, core: number) => `${n} aulas${core ? `, ${core} no núcleo` : ''}`,
};

const en: typeof ptBr = {
	module: 'Module',
	lesson: 'Lesson',
	core: 'Common core',
	coreShort: 'core',
	coreLegend: 'Common core: start with these',
	review: 'Module quiz and practice',
	minutes: 'min read',
	alsoCalled: 'Also seen as',
	tags: 'Topics',
	before: 'Before this lesson',
	soon: 'in production',
	reviewed: 'Rules checked on',
	brazil: 'Content specific to Brazil',
	outdated: 'The Portuguese original changed after this translation. Some passages may be out of date.',
	prev: 'Previous lesson',
	next: 'Next lesson',
	filter: 'Search the course',
	filterHint: 'Type to filter. Enter searches every lesson.',
	filterNone: 'No title matches. Press Enter to search the text of the lessons.',
	courseIndex: 'Course index',
	glossary: 'Glossary',
	home: 'Home',
	toggleIndex: 'Show or hide the index',
	searchPage: 'Search',
	searching: 'Searching…',
	results: (n, q) => (n === 0 ? `Nothing found for “${q}”.` : `${n} ${n === 1 ? 'result' : 'results'} for “${q}”`),
	searchError: 'Search did not load. Reload the page to try again.',
	disclaimer:
		'This course is educational and is not investment advice. Trading involves risk of loss, including more than you deposited in leveraged products.',
	taxNotice:
		'Before anything else: talk to a specialized accountant about your questions and your own situation. This lesson is only a general, high-level overview. It is not tax advice, and the rules can change.',
	play: 'Play',
	pause: 'Pause',
	replay: 'Watch again',
	stepPrev: 'Previous step',
	stepNext: 'Next step',
	step: 'Step',
	fictional: 'Fictional data, made for this lesson.',
	lessonsWritten: (n, total) => `${n} of ${total} lessons published`,
	lessonsCount: (n, core) => `${n} lessons${core ? `, ${core} in the core` : ''}`,
};

const levels = {
	'pt-br': { essential: 'Essencial', intermediate: 'Intermediário', advanced: 'Avançado', specialization: 'Especialização' },
	en: { essential: 'Essential', intermediate: 'Intermediate', advanced: 'Advanced', specialization: 'Specialization' },
};

export const toLocale = (value: string | undefined): Locale => (value === 'en' ? 'en' : 'pt-br');
export const ui = (locale: string | undefined) => ({ 'pt-br': ptBr, en })[toLocale(locale)];
export const levelName = (locale: string | undefined, level: keyof (typeof levels)['en']) =>
	levels[toLocale(locale)][level];
