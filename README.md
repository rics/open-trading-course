# Open Trading Course · Formação Livre em Trading

Free and open trading course in multiple languages, with short lessons and animated charts.
Curso aberto e gratuito de trading em vários idiomas, com aulas curtas e gráficos animados.

**Read it / Leia:** [English](https://rics.github.io/open-trading-course/en/) · [Português](https://rics.github.io/open-trading-course/pt-br/)

Educational content only, not investment advice. / Conteúdo educativo, não é recomendação de investimento.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm ci
npm run dev       # local site (search works only after a build)
npm run build     # static site in dist/
npm run check     # course rules and internal links
npm run status    # progress and next lessons
```

## Where things are

- `ROADMAP.md`: stage, next action and decisions
- `CLAUDE.md`: how to make a lesson
- `docs/`: lesson plan, writing guide and design standard
- `src/content/docs/<language>/<module>/<lesson>.mdx`: lessons
- `src/scenes/`: charts, with the text of each language in its own file
- `src/data/`: curriculum and glossary

MIT license.
