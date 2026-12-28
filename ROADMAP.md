# Roadmap

Arquivo de retomada. Quem abrir o projeto depois de uma pausa começa por aqui e depois roda `npm run status`, que conta as aulas prontas direto dos arquivos e lista as próximas.

## Onde estamos

**Etapa 3: núcleo comum. O Rics aprovou as piloto e mandou seguir com o resto do projeto.**

**Próxima ação:** escrever as aulas ★ na ordem que `npm run status` mostra. Ao fechar as aulas ★ de um módulo, fazer o quiz e a prática dele em `MM/review.mdx`.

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
- [ ] Glossário de tradução: cresce junto com cada aula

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
- [ ] Aulas restantes dos módulos do núcleo
- [ ] Módulos 9, 11, 15, 16, 17, 18 e 19
- [ ] Revisão do Módulo 19 por um contador
- [ ] Conferir de novo as aulas com data de revisão
- [ ] Mudar `LAUNCHED` para `true`, publicar e divulgar

## Decisões

| Data | Decisão |
| --- | --- |
| 2026-12-28 | Objetivo: recurso gratuito e completo para quem está aprendendo. Sem prazo. |
| 2026-12-28 | O Rics revisa as aulas-piloto e uma amostra. O restante segue sem revisão aula a aula. |
| 2026-12-28 | Versão clara e escura, e gráficos animados sempre que ajudarem a explicar. |
| 2026-12-28 | Piloto aprovadas sem mudanças. Seguir com todo o projeto, sem esperar revisão de cada lote. |
| 2026-12-28 | Site em Astro com Starlight. Repositório público durante a produção, fora dos buscadores (sugestão do Claude, sem objeção até aqui). |

O escopo aprovado e as decisões anteriores estão em `docs/plano-de-aulas.md`.
