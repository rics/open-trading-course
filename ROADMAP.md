# Roadmap

Arquivo de retomada. Quem abrir o projeto depois de uma pausa começa por aqui e depois roda `npm run status`, que conta as aulas prontas direto dos arquivos e lista as próximas.

## Onde estamos

**As 473 aulas estão prontas nos dois idiomas, com quiz e prática em todos os módulos. O Rics escolheu lançar em 2026-12-28, já aberto aos buscadores, sem esperar a revisão do Módulo 19 por um contador.**

**Próxima ação:** conferir se o site está no ar em https://rics.github.io/open-trading-course/. A publicação é manual: Settings > Pages > Source: GitHub Actions (uma vez) e depois o workflow Deploy na branch `main`. A cada mudança publicada, rodar o Deploy de novo.

**Pendente:** a revisão do Módulo 19 por um contador. As aulas têm aviso no topo.

**Manutenção:** as aulas com data de revisão (módulos 15 a 19 e algumas dos demais) foram conferidas em 28 de dezembro de 2026. Rever no começo de cada ano, principalmente impostos, custos, horários e margens. As regras da declaração de 2027 ainda não tinham saído nessa data (aulas 19.03 e 19.12).

## Etapas

### 1. Base do site e aulas-piloto
- [x] Site em português e inglês, com índice, filtro, busca, glossário e troca de idioma na mesma aula
- [x] Padrão de design com versão clara e escura (`docs/DESIGN.md`)
- [x] Gráficos animados e exercícios interativos
- [x] Aulas-piloto 04.08, 14.04 e 19.04 nos dois idiomas
- [x] Aprovação do molde e do visual

### 2. Padrões de produção
- [x] Primeira versão do guia de escrita (`docs/WRITING.md`)
- [x] Verificações de links, numeração, textos dos gráficos e traduções desatualizadas (`npm run check`)
- [x] Quiz de fim de módulo e página de exercício prático (modelo: `00/review.mdx`)
- [x] Glossário de tradução, com os termos de todas as aulas

### 3. Núcleo comum: 120 aulas
Um lote por módulo, na ordem: 0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 13, 14 e 20. Só as aulas ★ de cada um.
- [x] Módulo 0 (13 aulas, quiz e prática)
- [x] Módulo 1 (15 aulas, quiz e prática)
- [x] Módulo 2 (12 aulas, quiz e prática)
- [x] Módulo 3 (1 aula; quiz e prática quando o módulo ficar completo)
- [x] Módulo 4 (15 aulas, quiz e prática)
- [x] Módulo 5 (12 aulas, quiz e prática)
- [x] Módulo 6 (11 aulas, quiz e prática)
- [x] Módulo 7 (6 aulas, quiz e prática)
- [x] Módulo 8 (1 aula; quiz e prática quando o módulo ficar completo)
- [x] Módulo 10 (7 aulas, quiz e prática)
- [x] Módulo 12 (10 aulas, quiz e prática)
- [x] Módulo 13 (9 aulas, quiz e prática)
- [x] Módulo 14 (4 aulas, quiz e prática)
- [x] Módulo 20 (4 aulas, quiz e prática)

### 4. Demais módulos e lançamento: 353 aulas
- [x] Módulo 0 completo
- [x] Módulo 1 completo
- [x] Módulo 2 completo
- [x] Módulo 3 completo
- [x] Módulo 4 completo
- [x] Módulo 6 completo
- [x] Módulo 7 completo
- [x] Módulo 8 completo
- [x] Módulo 9 completo
- [x] Módulo 10 completo
- [x] Módulo 11 completo
- [x] Módulo 12 completo
- [x] Módulo 13 completo
- [x] Módulo 14 completo
- [x] Módulo 15 completo
- [x] Módulo 16 completo
- [x] Módulo 17 completo
- [x] Módulo 18 completo
- [x] Módulo 19 completo
- [x] Módulo 20 completo
- [ ] Revisão do Módulo 19 por um contador
- [x] Revisão final do site: todas as páginas abertas em tela de celular, links das fontes e referências entre aulas (28/12/2026)
- [x] `LAUNCHED` em `true`
- [ ] Site no ar e divulgação

## Decisões

| Data | Decisão |
| --- | --- |
| 2026-12-28 | Objetivo: recurso gratuito e completo para quem está aprendendo. Sem prazo. |
| 2026-12-28 | O Rics revisa as aulas-piloto e uma amostra. O restante segue sem revisão aula a aula. |
| 2026-12-28 | Versão clara e escura, e gráficos animados sempre que ajudarem a explicar. |
| 2026-12-28 | Piloto aprovadas sem mudanças. Seguir com todo o projeto, sem esperar revisão de cada lote. |
| 2026-12-28 | Site em Astro com Starlight. Repositório público durante a produção, fora dos buscadores (sugestão do Claude, sem objeção até aqui). |
| 2026-12-28 | Publicar o site só quando o curso estiver completo. |
| 2026-12-28 | Lançar já com buscadores. O Módulo 19 sai antes da revisão do contador, com o aviso no topo das aulas. |

O escopo aprovado e as decisões anteriores estão em `docs/plano-de-aulas.md`.
